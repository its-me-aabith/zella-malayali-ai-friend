ZELLA offline face models (face-api.js weights, bundled in APK v1.1.0)
JS: loadFromUri("models") relative to index.html, i.e.
file:///android_asset/models/ (tinyFaceDetector, faceLandmark68Net,
faceRecognitionNet). Model shards are stored as base64 text in
models-b64/ (base64 parts)  and decoded into this folder at build time
(decodeFaceModels task); the weights_manifest.json files live here.
