async function check() {
    try {
        const res1 = await fetch('https://nikiliveagency.com/wp-content/uploads/elementor/css/post-11.css?ver=1791607736');
        const css1 = await res1.text();
        console.log('post-11.css length:', css1.length);
        const colors1 = [...new Set(css1.match(/#[0-9a-fA-F]{3,8}\b/g) || [])];
        console.log('Colors in post-11:', colors1);
        const vars1 = css1.match(/--e-global-color-[a-z0-9_-]+:[^;]+/g) || [];
        console.log('Global color vars:', vars1);

        const res2 = await fetch('https://nikiliveagency.com/wp-content/uploads/elementor/css/post-291.css?ver=1791629103');
        const css2 = await res2.text();
        console.log('post-291.css length:', css2.length);
        const colors2 = [...new Set(css2.match(/#[0-9a-fA-F]{3,8}\b/g) || [])];
        console.log('Colors in post-291:', colors2.slice(0, 20));
        const gradients = css2.match(/linear-gradient\([^)]+\)/g) || [];
        console.log('Gradients in post-291:', gradients.slice(0, 10));
    } catch (e) {
        console.error(e);
    }
}
check();
