<?php

namespace MediaWiki\Extension\DiagramStudio\Parser;

use MediaWiki\Html\Html;

class MermaidTag {

        public static function render( $input, array $args, $parser, $frame ) {
    
        $parser->getOutput()->addModules( [ 'ext.diagramStudio.mermaid' ] );
    
        return Html::rawElement(
            'div',
            [
                'class' => 'diagramstudio-mermaid',
                'data-mermaid' => '1'
            ],
            htmlspecialchars($input, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
        );
    }
}