'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const globals = require( 'globals' );
const noJquery = require( 'eslint-plugin-no-jquery' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	src: [ 'src/**' ],
	qunit: [ 'tests/node-qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

// Shared by src and tests (was src/.eslintrcshared.json)
const sharedConfig = [
	wikimedia( 'common', 'language/es6', 'jquery', 'mediawiki' ),
	{
		languageOptions: {
			globals: globals.browser
		},
		settings: {
			jsdoc: {
				mode: 'typescript'
			}
		}
	}
];

module.exports = defineConfig( [
	globalIgnores( [
		// Third-party libraries
		'lib/',

		// Build
		'coverage/',
		'docs/',
		'resources/dist/',
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// webpack.config.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ wikimedia( 'language/es6' ) ]
	},
	{
		files: rootDirs.src,
		extends: [ sharedConfig, noJquery.configs[ 'flat/all' ] ],
		rules: {
			'no-jquery/no-jquery-constructor': 'error',
			'no-jquery/no-find-collection': 'error',
			'no-jquery/no-attr': 'error',
			'no-jquery/no-class': 'error',
			'no-jquery/no-text': 'error',
			'no-jquery/no-css': 'error',
			'no-jquery/no-other-methods': 'error',
			'no-jquery/no-html': 'error',
			'no-jquery/no-class-state': 'error',
			'no-jquery/no-deferred': 'error',
			'no-jquery/no-when': 'error',
			'no-jquery/no-extend': 'error',
			'compat/compat': 'off',
			'jsdoc/no-undefined-types': 'off',
			'unicorn/no-useless-promise-resolve-reject': 'warn'
		}
	},

	// Tests
	{
		files: rootDirs.qunit,
		extends: [ sharedConfig, wikimedia( 'qunit' ) ],
		languageOptions: {
			sourceType: 'commonjs'
		},
		rules: {
			'no-jquery/no-class-state': 'off',
			'es-x/no-hashbang': 'warn'
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			sourceType: 'module',
			globals: {
				mw: 'readonly'
			}
		},
		rules: {
			'wdio/no-pause': 'warn'
		}
	}
] );
