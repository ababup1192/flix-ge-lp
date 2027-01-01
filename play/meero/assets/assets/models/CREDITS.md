# 犬と羊の形の出どころ

| ファイル | 元のモデル | 作者 | ライセンス | 配布ページ |
|---|---|---|---|---|
| dog.glb | Husky | Quaternius | CC0 1.0（商用可・表示不要） | https://poly.pizza/m/wcWiuEqwzq |
| sheep.glb | Sheep | Quaternius | CC0 1.0（商用可・表示不要） | https://poly.pizza/m/C39AUXUUes |

`art/models/build_animals.py` で作り直している: 面を細かくして丸める・口を切り開く・毛と頭の大きさ・塗り（犬はボーダーコリーの白黒）・骨の付け直し・犬の Gallop を羊にも移す。
作り直す時は、配布ページから 2 つの glb を取ってから:

```bash
python3 art/models/build_animals.py <husky.glb> <sheep.glb>
```
