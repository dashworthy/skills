# Compose from parts

> Ship a component as small named parts that the caller puts together, not as one component with a prop for every region.

## Why

In shadcn/ui: Composition: "Every component uses a common, composable interface." Card is seven exports: Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent and CardFooter.

A caller who needs a card without a footer leaves the footer out. One who needs two actions puts in two. The alternative, `<Card title subtitle actions footer icon headerRight />`, grows a prop each time a use differs. Each prop is another branch to test, until a `renderX` prop hands the layout back to the caller anyway. Parts keep the component's surface small and let the caller's markup say what the screen is.

## Ask

- Does a prop take text or markup for a region (`title`, `footer`, `headerRight`, `renderActions`)? Would a part be simpler?
- How many props control which regions appear? Each one doubles the combinations.
- Can each part be used, left out or repeated without breaking the others?
- Are the parts named root plus region (`CardHeader`) and exported together?
- If the root must know which parts are present, does it read that from the markup or from context, not from props?

## Where to look

- Components with many optional text or node props.
- `showHeader` and `hideFooter` booleans.
- Render props for regions.
- Components used with most of their props unset.

## Guardrail

Parts move the assembly to the caller. When every use puts together the same parts in the same order, that assembly is a use case. Give it a name as a block, and don't make every caller repeat it. Small fixed things, like a badge, don't need parts. A component driven by data (a table of 500 rows) can take its data as a prop and still render parts inside.

## Done well

A new use of the component needs no new prop. Its props describe the component, not its contents.
