mw.hook('wikipage.content').add(function ($content) {

    console.log("Mermaid hook activo");

    if (!window.mermaid) return;

    window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "loose"
    });

    $content.find('[data-mermaid="1"]').each(function () {

        const code = this.textContent.trim();
        if (!code) return;

        const container = document.createElement('div');
        this.replaceWith(container);

        const id = 'mmd-' + Math.random().toString(36).substring(2, 9);

        window.mermaid.render(id, code)
            .then(({ svg }) => {
                container.innerHTML = svg;
            })
            .catch(err => {
                console.error(err);
                container.innerHTML = "<pre style='color:red'>" + err + "</pre>";
            });

    });

});