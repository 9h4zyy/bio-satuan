async function checkMore() {
    try {
        const res1 = await fetch('https://nikiliveagency.com/wp-content/uploads/elementor/css/post-3916.css?ver=1791607736');
        const css1 = await res1.text();
        console.log('post-3916.css length:', css1.length);
        const res2 = await fetch('https://nikiliveagency.com/wp-content/uploads/elementor/css/post-360.css?ver=1791877578');
        const css2 = await res2.text();
        console.log('post-360.css length:', css2.length);

        console.log('CSS from 3916:', css1.slice(0, 1000));
        console.log('CSS from 360:', css2.slice(0, 1000));
    } catch(e) {
        console.error(e);
    }
}
checkMore();
