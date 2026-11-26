async function inspectVars() {
    const res = await fetch('https://nikiliveagency.com/wp-content/uploads/elementor/css/post-11.css?ver=1791607736');
    const css = await res.text();
    
    // Find all custom variable declarations --xxx: yyy;
    const vars = css.match(/--[a-zA-Z0-9_-]+:\s*[^;]+;/g) || [];
    console.log('Total custom vars:', vars.length);
    console.log('Custom vars:', [...new Set(vars)]);
}
inspectVars();
