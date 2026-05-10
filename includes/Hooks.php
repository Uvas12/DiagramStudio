<?php

namespace MediaWiki\Extension\DiagramStudio;

use MediaWiki\Output\OutputPage;
use MediaWiki\Parser\ParserOutput;
use Skin;

class Hooks {

	public static function onParserFirstCallInit( $parser ) {

		$parser->setHook(
			'graphviz',
			'MediaWiki\Extension\DiagramStudio\Parser\GraphvizTag::render'
		);

		return true;
	}

	public static function onOutputPageParserOutput(
		OutputPage $out,
		ParserOutput $parserOutput
	) {

		$out->addHeadItem(
			'diagramstudio-graphviz',
			'<script src="' .
			$GLOBALS['wgExtensionAssetsPath'] .
			'/DiagramStudio/modules/vendor/graphviz/graphviz.umd.js"></script>'
		);

		return true;
	}
}