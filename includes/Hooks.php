<?php

namespace MediaWiki\Extension\DiagramStudio;

use MediaWiki\Output\OutputPage;
use MediaWiki\Parser\ParserOutput;

class Hooks {

    public static function onParserFirstCallInit( $parser ) {

        // Graphviz
        $parser->setHook(
            'graphviz',
            'MediaWiki\Extension\DiagramStudio\Parser\GraphvizTag::render'
        );

        // Mermaid
        $parser->setHook(
            'mermaid',
            'MediaWiki\Extension\DiagramStudio\Parser\MermaidTag::render'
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

    public static function onBeforePageDisplay( $out, $skin ) {

        $out->addModules([
            'ext.diagramStudio.mermaid'
        ]);

        return true;
    }
}