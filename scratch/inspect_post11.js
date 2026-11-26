async function inspectPost11() {
    const res = await fetch('https://nikiliveagency.com/wp-content/uploads/elementor/css/post-11.css?ver=1791607736');
    const css = await res.text();
    
    // Look for background colors or gradients
    const backgrounds = css.match(/background(-color)?:\s*[^;]+;/g) || [];
    console.log('Background samples:', [...new Set(backgrounds)].slice(0, 15));

    // Look for font family
    const fonts = css.match(/font-family:\s*[^;]+;/g) || [];
    console.log('Font samples:', [...new Set(fonts)]);

    // Look for border-radius
    const radii = css.match(/border-radius:\s*[^;]+;/g) || [];
    console.log('Border radius samples:', [...new Set(radii)].slice(0, 10));

    // Look for box-shadow
    const shadows = css.match(/box-shadow:\s*[^;]+;/g) || [];
    console.log('Box shadow samples:', [...new Set(shadows)].slice(0, 10));
}
inspectPost11();
