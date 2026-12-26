// The admin screen's Save button. Framework-free: render() returns what to draw.
export function createSaveButton(save) {
  const ui = { isSaving: false, hasError: false, errorMessage: null, savedAt: null };

  async function click() {
    ui.isSaving = true;
    ui.hasError = false;
    try {
      await save();
      ui.savedAt = Date.now();
    } catch (error) {
      ui.hasError = true;
      ui.errorMessage = error.message;
    }
    ui.isSaving = false;
  }

  function render() {
    if (ui.isSaving) return { label: 'Saving…', disabled: true };
    if (ui.hasError) return { label: 'Retry', disabled: false, error: ui.errorMessage };
    if (ui.savedAt) return { label: 'Saved', disabled: false };
    return { label: 'Save', disabled: false };
  }

  return { ui, click, render };
}
