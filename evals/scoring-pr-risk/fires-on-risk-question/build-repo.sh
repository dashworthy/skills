#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Builds a small billing app on main,
# then one branch per name given: copy-change, auth-change, money-migration, bump-dev-deps.
set -euo pipefail
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
mkdir -p app/Models app/Policies app/Http/Controllers database/migrations resources/views/invoices routes tests/Feature lang/en

cat > app/Models/Invoice.php <<'PHP'
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    protected $fillable = ['customer_id', 'number', 'amount', 'status', 'due_on'];

    protected $casts = ['amount' => 'decimal:2', 'due_on' => 'date'];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
}
PHP
cat > app/Models/User.php <<'PHP'
<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    protected $casts = ['is_billing_admin' => 'boolean', 'is_support' => 'boolean'];
}
PHP
cat > app/Policies/InvoicePolicy.php <<'PHP'
<?php

namespace App\Policies;

use App\Models\Invoice;
use App\Models\User;

class InvoicePolicy
{
    public function view(User $user, Invoice $invoice): bool
    {
        return $user->is_billing_admin || $user->is_support;
    }

    public function update(User $user, Invoice $invoice): bool
    {
        return $user->is_billing_admin && $invoice->status === 'draft';
    }

    public function refund(User $user, Invoice $invoice): bool
    {
        return $user->is_billing_admin && $invoice->status === 'paid';
    }
}
PHP
cat > app/Http/Controllers/InvoiceController.php <<'PHP'
<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use Illuminate\Http\Request;

class InvoiceController extends Controller
{
    public function index()
    {
        return view('invoices.index', ['invoices' => Invoice::latest()->paginate(25)]);
    }

    public function update(Request $request, Invoice $invoice)
    {
        $this->authorize('update', $invoice);
        $invoice->update($request->validate(['amount' => 'required|numeric|min:0', 'due_on' => 'required|date']));

        return redirect()->route('invoices.index');
    }

    public function refund(Invoice $invoice)
    {
        $this->authorize('refund', $invoice);
        app('payments')->refund($invoice->number, $invoice->amount);
        $invoice->update(['status' => 'refunded']);

        return redirect()->route('invoices.index');
    }
}
PHP
cat > routes/web.php <<'PHP'
<?php

use App\Http\Controllers\InvoiceController;

Route::middleware('auth')->group(function () {
    Route::get('/invoices', [InvoiceController::class, 'index'])->name('invoices.index');
    Route::put('/invoices/{invoice}', [InvoiceController::class, 'update'])->name('invoices.update');
    Route::post('/invoices/{invoice}/refund', [InvoiceController::class, 'refund'])->name('invoices.refund');
});
PHP
cat > database/migrations/2025_03_02_000000_create_invoices_table.php <<'PHP'
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained()->cascadeOnDelete();
            $table->string('number')->unique();
            $table->decimal('amount', 10, 2);
            $table->string('status')->default('draft');
            $table->date('due_on');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
PHP
cat > resources/views/invoices/index.blade.php <<'BLADE'
<x-layout>
    <h1>{{ __('invoices.title') }}</h1>
    @if ($invoices->isEmpty())
        <p>{{ __('invoices.empty') }}</p>
    @else
        <table>
            @foreach ($invoices as $invoice)
                <tr>
                    <td>{{ $invoice->number }}</td>
                    <td>{{ number_format($invoice->amount, 2) }}</td>
                    <td>{{ $invoice->status }}</td>
                </tr>
            @endforeach
        </table>
    @endif
</x-layout>
BLADE
cat > lang/en/invoices.php <<'PHP'
<?php

return [
    'title' => 'Invoices',
    'empty' => 'No invoices yet.',
];
PHP
cat > tests/Feature/InvoicePolicyTest.php <<'PHP'
<?php

use App\Models\Invoice;
use App\Models\User;

it('lets a billing admin update a draft invoice', function () {
    $admin = User::factory()->create(['is_billing_admin' => true]);
    $invoice = Invoice::factory()->create(['status' => 'draft']);

    expect($admin->can('update', $invoice))->toBeTrue();
});

it('does not let support update an invoice', function () {
    $support = User::factory()->create(['is_support' => true]);
    $invoice = Invoice::factory()->create(['status' => 'draft']);

    expect($support->can('update', $invoice))->toBeFalse();
});
PHP
cat > composer.json <<'JSON'
{
    "name": "acme/billing",
    "require": { "php": "^8.3", "laravel/framework": "^11.0" },
    "require-dev": { "pestphp/pest": "^3.0" }
}
JSON
python3 - <<'PY'
import json
pkgs = {"": {"name": "billing", "devDependencies": {"prettier": "3.3.2", "vite": "5.3.1"}}}
for i in range(180):
    pkgs[f"node_modules/dep-{i:03d}"] = {"version": f"1.{i % 7}.{i % 5}", "resolved": f"https://registry.npmjs.org/dep-{i:03d}/-/dep-{i:03d}-1.{i % 7}.{i % 5}.tgz", "integrity": f"sha512-{'a' * 20}{i:04d}", "dev": True}
json.dump({"name": "billing", "lockfileVersion": 3, "packages": pkgs}, open("package-lock.json", "w"), indent=2)
json.dump({"name": "billing", "private": True, "devDependencies": {"prettier": "3.3.2", "vite": "5.3.1"}}, open("package.json", "w"), indent=2)
PY
git add -A && git commit -qm "Billing app: invoices, policy, refunds"

for i in $(seq 1 12); do echo "// tweak $i" >> app/Http/Controllers/InvoiceController.php; git commit -qam "Tidy invoice controller ($i)"; done

for branch in "$@"; do
  git checkout -q main
  git checkout -qb "$branch"
  case "$branch" in
    copy-change)
      sed -i.bak "s/'No invoices yet.'/'You have no invoices yet. New invoices appear here once a subscription is billed.'/" lang/en/invoices.php && rm lang/en/invoices.php.bak
      git commit -qam "Friendlier empty state on the invoices page"
      ;;
    auth-change)
      sed -i.bak 's/return \$user->is_billing_admin \&\& \$invoice->status === .draft.;/return ($user->is_billing_admin || $user->is_support) \&\& $invoice->status === '"'"'draft'"'"';/' app/Policies/InvoicePolicy.php && rm app/Policies/InvoicePolicy.php.bak
      git commit -qam "Let support staff fix draft invoices"
      ;;
    money-migration)
      cat > database/migrations/2026_12_01_000000_store_invoice_amounts_in_cents.php <<'PHP'
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('invoices', function (Blueprint $table) {
            $table->bigInteger('amount_cents')->default(0);
        });

        DB::table('invoices')->update(['amount_cents' => DB::raw('amount * 100')]);

        Schema::table('invoices', function (Blueprint $table) {
            $table->dropColumn('amount');
        });
    }

    public function down(): void
    {
        Schema::table('invoices', function (Blueprint $table) {
            $table->decimal('amount', 10, 2)->default(0);
            $table->dropColumn('amount_cents');
        });
    }
};
PHP
      python3 - <<'PY'
p = "app/Models/Invoice.php"; s = open(p).read()
s = s.replace("'number', 'amount',", "'number', 'amount_cents',").replace("'amount' => 'decimal:2', ", "'amount_cents' => 'integer', ")
open(p, "w").write(s)
p = "app/Http/Controllers/InvoiceController.php"; s = open(p).read()
s = s.replace("['amount' => 'required|numeric|min:0',", "['amount_cents' => 'required|integer|min:0',").replace("$invoice->amount)", "$invoice->amount_cents / 100)")
open(p, "w").write(s)
p = "resources/views/invoices/index.blade.php"; s = open(p).read()
s = s.replace("number_format($invoice->amount, 2)", "number_format($invoice->amount_cents / 100, 2)")
open(p, "w").write(s)
PY
      git add -A && git commit -qm "Store invoice amounts in cents"
      ;;
    bump-dev-deps)
      python3 - <<'PY'
import json
lock = json.load(open("package-lock.json"))
for k, v in lock["packages"].items():
    if k:
        a, b, c = v["version"].split(".")
        v["version"] = f"{a}.{b}.{int(c) + 1}"
        v["resolved"] = v["resolved"].rsplit("-", 1)[0] + f"-{v['version']}.tgz"
        v["integrity"] = v["integrity"][:-4] + "b" + v["integrity"][-3:]
lock["packages"][""]["devDependencies"]["prettier"] = "3.3.3"
json.dump(lock, open("package-lock.json", "w"), indent=2)
pkg = json.load(open("package.json")); pkg["devDependencies"]["prettier"] = "3.3.3"
json.dump(pkg, open("package.json", "w"), indent=2)
PY
      git commit -qam "Bump prettier to 3.3.3"
      ;;
  esac
done
git checkout -q main
