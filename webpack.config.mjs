import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';
import TerserPlugin from 'terser-webpack-plugin';
import { bundler } from '@ckeditor/ckeditor5-dev-utils';

const __dirname = path.dirname( fileURLToPath( import.meta.url ) );

// The `ckeditor5` umbrella package ships prebuilt UMD translation files. Copy them next to the bundle
// (as `<lang>.js`) so the build keeps the same `build/translations` layout as before.
const copyTranslationsPlugin = {
	apply: compiler => {
		compiler.hooks.afterEmit.tap( 'CopyCKEditorTranslations', () => {
			const sourceDir = path.join( __dirname, 'node_modules/ckeditor5/dist/translations' );
			const targetDir = path.join( __dirname, 'build/translations' );

			fs.mkdirSync( targetDir, { recursive: true } );

			for ( const file of fs.readdirSync( sourceDir ) ) {
				if ( file.endsWith( '.umd.js' ) ) {
					fs.copyFileSync( path.join( sourceDir, file ), path.join( targetDir, file.replace( /\.umd\.js$/, '.js' ) ) );
				}
			}
		} );
	}
};

export default {
	devtool: 'source-map',

	entry: './src/ckeditor.js',

	output: {
		path: path.join( __dirname, 'build' ),
		filename: 'ckeditor.js',
		library: {
			name: 'ClassicEditor',
			type: 'umd',
			export: 'default'
		}
	},

	optimization: {
		minimize: true,
		minimizer: [
			new TerserPlugin( {
				terserOptions: {
					format: {
						comments: /^!/
					}
				},
				extractComments: false
			} )
		]
	},

	plugins: [
		new webpack.BannerPlugin( {
			banner: bundler.getLicenseBanner(),
			raw: true
		} ),
		copyTranslationsPlugin
	],

	module: {
		rules: [
			{
				test: /\.svg$/,
				use: [ 'raw-loader' ]
			},
			{
				test: /\.css$/,
				use: [
					{
						loader: 'style-loader',
						options: {
							injectType: 'singletonStyleTag',
							attributes: { 'data-cke': true }
						}
					},
					'css-loader'
				]
			}
		]
	}
};
