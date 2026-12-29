CKEditor 5 classic editor build extended
========================================

Extended verison of the classic editor build of CKEditor 5

## Quick start

First, install the build from npm:

```bash
npm install ckeditor5-build-classic-extended
yarn add ckeditor5-build-classic-extended
```

Load the build with a script tag. It exposes a global `ClassicEditor`, and it is a UMD bundle that bundlers can import:

```html
<script src="node_modules/ckeditor5-build-classic-extended/build/ckeditor.js"></script>
<script>
	ClassicEditor
		.create( document.querySelector( '#editor' ), {
			licenseKey: 'GPL'
		} )
		.then( editor => {
			console.log( 'Editor is ready.', editor );
		} )
		.catch( error => {
			console.error( error );
		} );
</script>
```

## Included features

This build is based on CKEditor 5 v49.3.2 and includes the following plugins:

- Text formatting: bold, italic, underline, strikethrough, subscript, superscript, code, highlight, font family, font size, font color, font background color, remove format
- Structure: headings, paragraphs, text alignment, block quote, code block, horizontal line, page break, special characters, text transformation, autoformat
- Lists and indentation: bulleted, numbered and to-do lists, indent, outdent, indent block
- Links and media: links, link image, media embed (with wrap text and break text toolbar buttons)
- Images: image upload, image caption, image resize, image style (full, align left, align center, align right), image toolbar, alternative text
- Tables: table, table toolbar, table cell and table properties
- Paste from Office
- Full Screen mode (custom plugin, see `src/FullScreen.js`)
- Word count

The default toolbar is: heading, bold, italic, link, bulleted list, numbered list, indent, outdent, image upload, block quote, insert table, media embed, undo, redo, full screen.

## Configuration

Pass a configuration object as the second argument of `ClassicEditor.create()`. Any option you do not set uses the defaults defined in `src/ckeditor.js`.

```js
ClassicEditor.create( document.querySelector( '#editor' ), {
	licenseKey: 'GPL',
	toolbar: {
		items: [ 'bold', 'italic', 'link', '|', 'imageUpload', 'undo', 'redo' ]
	},
	language: 'en'
} );
```

- `licenseKey` - required by CKEditor 5 v49. `'GPL'` selects the open-source license (GPL-2.0-or-later).
- `toolbar.items` - the toolbar buttons and their order.
- `language` - the UI language code, for example `'en'`, `'de'` or `'fr'`. The translations are not bundled in `ckeditor.js`. Load the matching file from `build/translations/` (for example `<script src="build/translations/de.js"></script>`) before creating the editor. Without it, the UI stays in English.

## Image upload

The upload adapter is chosen per editor instance from the configuration. You do not need to rebuild the package.

### Base64 (default)

When `simpleUpload` is not set, images are converted to Base64 data URLs and stored in the editor content. No server is needed. This is the simplest option, but the content can become large.

```js
ClassicEditor.create( document.querySelector( '#editor' ), {
	licenseKey: 'GPL'
} );
```

### Upload to your server

Set `simpleUpload` to send each image to your endpoint with `XMLHttpRequest`:

```js
ClassicEditor.create( document.querySelector( '#editor' ), {
	licenseKey: 'GPL',
	simpleUpload: {
		uploadUrl: 'https://example.com/upload',
		headers: {
			'X-CSRF-TOKEN': 'CSRF-Token'
		}
	}
} );
```

- `uploadUrl` - required. If it is missing, CKEditor logs a warning and falls back to Base64.
- `headers` - optional HTTP headers sent with each upload, for example an authorization or CSRF token.

Your server must accept a `multipart/form-data` POST with the file in the `upload` field, and respond with JSON that contains the URL of the stored image:

```json
{
	"default": "https://example.com/images/file.png"
}
```

Any other HTTP status code, or a response without `default`, is treated as a failed upload. For CORS, allow the editor's origin and the headers you configure. See the [Simple upload adapter guide](https://ckeditor.com/docs/ckeditor5/latest/features/images/image-upload/simple-upload-adapter.html) for server examples.

## Troubleshooting

- **The media toolbar shows a `widget-toolbar-no-items` warning.** Make sure `mediaEmbed.toolbar` is set, as in the default configuration.
- **Images are stored as long Base64 strings.** Set `simpleUpload.uploadUrl` to store images on your server.
- **The upload fails with a CORS error.** Allow the editor's origin on your upload endpoint.
- **Known warning:** `toolbarview-item-unavailable {item: imageStyle:full}` may appear in the console. It does not affect the editor.

## Development

```bash
yarn install
yarn build
```

`yarn build` writes `build/ckeditor.js` and the translations. The sample page is in `sample/index.html`. Serve the repository root with any static server, for example `python3 -m http.server 8766`, and open `http://localhost:8766/sample/index.html`.

## License

Licensed under the terms of [GNU General Public License Version 2 or later](http://www.gnu.org/licenses/gpl.html). For full details about the license, please check the `LICENSE.md` file or [https://ckeditor.com/legal/ckeditor-oss-license](https://ckeditor.com/legal/ckeditor-oss-license).
