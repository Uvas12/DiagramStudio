( function () {

	'use strict';

	console.log(
		'DiagramStudio JS cargado'
	);

	let graphvizInstance = null;

	async function loadGraphviz() {

		if ( graphvizInstance ) {
			return graphvizInstance;
		}

		// Cargar script dinámicamente
		await new Promise( function (
			resolve,
			reject
		) {

			const existing =
				document.getElementById(
					'diagramstudio-graphviz'
				);

			if ( existing ) {

				resolve();
				return;
			}

			const script =
				document.createElement(
					'script'
				);

			script.id =
				'diagramstudio-graphviz';

			script.src =
				mw.config.get(
					'wgExtensionAssetsPath'
				) +
				'/DiagramStudio/modules/vendor/graphviz/graphviz.umd.js';

			script.onload =
				resolve;

			script.onerror =
				reject;

			document.head.appendChild(
				script
			);

		} );

		console.log(
			'graphviz.umd.js cargado'
		);

		const hpccWasm =
			window["@hpcc-js/wasm"];

		console.log(
			hpccWasm
		);

		if ( !hpccWasm ) {

			throw new Error(
				'HPCC WASM no encontrado.'
			);
		}

		// NUEVA API
		graphvizInstance =
			await hpccWasm.Graphviz.load();

		console.log(
			'Graphviz cargado OK'
		);

		return graphvizInstance;
	}

	async function renderGraphviz() {

		console.log(
			'Iniciando renderGraphviz'
		);

		let graphviz;

		try {

			graphviz =
				await loadGraphviz();

		} catch ( err ) {

			console.error(
				'ERROR init:',
				err
			);

			return;
		}

		document.querySelectorAll(
			'.ds-graphviz'
		).forEach( function (
			element
		) {

			if (
				element.dataset.rendered
			) {
				return;
			}

			const source =
				element.textContent.trim();

			console.log(
				'DOT:',
				source
			);

			try {

				const svg =
					graphviz.dot(
						source
					);

				console.log(
					'SVG generado'
				);

				element.innerHTML =
					svg;

				element.dataset.rendered =
					'true';

			} catch ( err ) {

				console.error(
					'ERROR render:',
					err
				);

				element.innerHTML =
					'<pre class="ds-error">' +
					err.message +
					'</pre>';
			}

		} );

	}

	mw.hook(
		'wikipage.content'
	).add( function () {

		console.log(
			'wikipage.content disparado'
		);

		renderGraphviz();

	} );

}() );