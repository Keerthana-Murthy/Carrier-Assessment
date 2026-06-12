# Engineering Notes

## Tradeoffs

### Excel as the data source

The application loads Excel workbooks directly in the browser. This makes
content updates straightforward because the source files can be replaced
without converting them to another format.

The tradeoff is that the `xlsx` library increases the JavaScript bundle size,
and workbook errors are discovered at runtime rather than during the build.
For a larger application, converting the workbooks to validated JSON during
the build would reduce client-side work and provide earlier error reporting.

### Responsive presentation

Desktop uses traditional tables because they support comparison across rows
and columns. Mobile uses expandable sections and cards to avoid forcing users
to navigate very wide tables on a small screen.

This creates two presentation paths that must remain behaviorally consistent.
A shared data model and more shared rendering utilities would reduce the risk
of desktop and mobile behavior diverging as features are added.

### Client-side search

Search checks all values in each row and requires no server or index. This is
simple and appropriate for the current workbook sizes.

For significantly larger datasets, filtering every row on each keystroke
could become slow. Debouncing, memoized normalized search values,
virtualization, or server-side search would then be worth considering.

### Workbook structure assumptions

The reader uses only the first worksheet and treats the first row as column
headings. The seven-segment style also depends on an exact `DISPLAY` heading.
These conventions keep the implementation small but make it sensitive to
spreadsheet formatting changes.

### Static hosting

GitHub Pages is inexpensive and suitable because the application is entirely
static. It does require the Vite base path and runtime workbook URLs to account
for the `/Carrier-Assessment/` repository path.

There is no backend for authentication, access control, analytics, or dynamic
content management. Those requirements would need a different hosting and
application architecture.

### Seven-segment font

The font is stored locally so the display does not depend on a third-party
font server at runtime. This improves reliability and avoids cross-origin
issues.

The custom font supports the current display values, but unsupported
characters will fall back to a monospace font and may look inconsistent.

## What I Would Add With More Time

1. **Stronger TypeScript types**

   Replace `any` with explicit workbook row and cell-value types. This would
   resolve the current ESLint errors and make table behavior easier to change
   safely.

2. **Loading and error states**

   Show progress while workbooks load and a clear message when a file is
   missing, malformed, or cannot be parsed. The current implementation can
   leave an empty section without explaining the failure.

3. **Workbook validation**

   Validate filenames, worksheets, required columns, and values before
   rendering. Validation could run in a build script so invalid source data
   prevents deployment.

4. **Automated tests**

   Add unit tests for workbook parsing, empty-column filtering, search, and
   `DISPLAY` detection. Add responsive component tests and an end-to-end test
   that verifies all workbooks load from the deployed base path.

5. **Accessibility improvements**

   Add `aria-expanded` and `aria-controls` to expandable mobile sections,
   improve table captions and header associations, verify keyboard navigation,
   and test color contrast and screen-reader output.

6. **Performance improvements**

   Convert Excel files to JSON at build time or lazy-load the `xlsx` parser.
   For large datasets, add row virtualization and debounce the search input.

7. **More robust table behavior**

   Add sorting, column-specific filtering, sticky headers, configurable column
   widths, and clear empty-result states.

8. **Automated quality checks**

   Run type checking, linting, tests, and the production build in pull requests
   before allowing deployment from `main`.

9. **Deployment verification**

    Add a post-deployment smoke test that checks the page, workbook files, and
    seven-segment font URLs. This would catch incorrect GitHub Pages base paths
    immediately.

10. **Content maintainability**

    Document the workbook schema in more detail or provide a small validation
    tool for non-developers who update the spreadsheets.

11. **Dependency cleanup**

    Audit and remove unused digital-font and clock packages to reduce install
    size and keep the dependency list aligned with the code actually used.

12. **Image-to-table conversion script**

    Build a script that accepts an image or scanned document containing a
    table, detects its rows and columns, extracts the text with OCR, and
    converts the result into either an Excel workbook or the relevant JSON
    structure used by the application.

    The script should include schema mapping for known table formats,
    normalization of headings such as `DISPLAY`, confidence scores, and a
    validation report for cells that need manual review. This would reduce
    repetitive data-entry work while avoiding silent errors caused by unclear
    images, merged cells, unusual layouts, or inaccurate OCR.
