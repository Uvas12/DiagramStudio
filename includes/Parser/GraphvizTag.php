<?php

namespace MediaWiki\Extension\DiagramStudio\Parser;

use MediaWiki\Html\Html;
use MediaWiki\Parser\Parser;
use PPFrame;

class GraphvizTag {

	public static function render(
		$input,
		array $args,
		Parser $parser,
		PPFrame $frame
	) {

		$parser->getOutput()->addModules( [
			'ext.diagramStudio.graphviz'
		] );

		return Html::rawElement(
			'div',
			[
				'class' => 'ds-graphviz'
			],
			htmlspecialchars( trim( $input ) )
		);
	}
}