/* ============================================================
   商品データ（人工甘味料不使用・無添加プロテインランキング）
   ------------------------------------------------------------
   ・楽天市場で実際に販売されている「人工甘味料不使用・無添加
     （保存料/着色料/香料などが不使用または最小限）」なプロテイン
     10点を調査し、掲載しています。
   ・順位(rank)は、楽天市場での人気度・口コミ・成分のシンプルさ
     （無添加度）・使いやすさを踏まえた当サイト独自の総合評価です。
     実際のレビュー点数をそのまま転記したものではありません。
   ・価格は変動しやすいため参考価格です。正確な最新価格は
     rakutenUrl 先の商品ページでご確認ください。
   ・image / rakutenUrl は楽天アフィリエイトのリンク・画像URLです。
   ・商品を追加/編集する場合はこの配列を編集してください。
   ============================================================ */
   export const PRODUCTS = [
    {
      id: 1,
      rank: 1,
      brand: "GronG（グロング）",
      name: "グラスフェッド ホエイプロテイン プレーン",
      type: "WPC（ホエイコンセントレート）",
      volume: "1kg",
      price: "4,980円前後",
      freeFrom: ["人工甘味料不使用", "香料無添加", "rBSTホルモン剤不使用"],
      tags: ["グラスフェッド", "Non-GMO", "プレーン"],
      color: "#5B8C3E",
      tagline: "牧草飼育牛の乳清だけを使った、添加物ゼロのグラスフェッドホエイプロテイン",
      features: [
        "牧草のみを食べて育ったグラスフェッド牛の乳清を100%使用",
        "たんぱく質含有率76.5%（アミノ酸スコア100）と無添加ながら高い含有率を確保",
        "rBST（乳牛成長ホルモン剤）を使用していない原料にこだわっている",
        "香料・甘味料を加えていないため、牛乳や豆乳、コーヒーなど好みの飲み方にアレンジしやすい"
      ],
      aroma:
        "香料を加えていないぶん、乳清たんぱく由来のほのかにミルキーな香りが中心。クセの強い獣臭さは少なく、牛乳で割るとスキムミルクのような素朴な香りに近づきます。",
      recommendFor: ["原材料をとことんシンプルにしたい人", "グラスフェッド原料にこだわりたい人", "自分で味を調整したい人"],
      // 提供いただいたHTMLがテキストリンクのみで商品画像を含んでいなかったため、画像は元の直リンクのままにしています
      image: "https://shop.r10s.jp/grong/cabinet/07429343/cp_pxline/grong-706_smn_251001.jpg",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/hgc/56957b7c.11d6653e.56957b7d.6fdd06a9/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgrong%2Fgronghttps%3A%2F%2Fitem.rakuten.co.jp%2Fgrong%2Fgrong-706%2F-706%2F&link_type=text&ut=eyJwYWdlIjoidXJsIiwidHlwZSI6InRleHQiLCJjb2wiOjF9"
    },
    {
      id: 2,
      rank: 2,
      brand: "BODYWING（ボディウイング）",
      name: "ホエイプロテイン ナチュラル",
      type: "WPC（ホエイコンセントレート）",
      volume: "1kg",
      price: "4,580円前後",
      freeFrom: ["砂糖不使用", "合成甘味料不使用", "保存料・着色料・香料不使用", "増粘剤・消泡剤不使用"],
      tags: ["無添加の先駆けブランド", "アミノ酸スコア100", "プレーン"],
      color: "#8B5E3C",
      tagline: "「余分なものは入れない」というコンセプトを長年貫く、無添加プロテインの定番",
      features: [
        "砂糖・合成甘味料・保存料・着色料・香料・増粘剤・消泡剤を一切添加していない",
        "アミノ酸スコア100の高品質なアメリカ産WPCホエイプロテイン100%を使用",
        "無添加ゆえに気になりやすい泡立ちも、シェイクしてしばらく置けば落ち着く設計",
        "遮光性・防湿性・酸素バリヤー性に優れたアルミスタンドパックで品質を保持"
      ],
      aroma:
        "甘さは一切なく、ミルクそのものの自然な風味が特徴。牛乳で割るとほんのり甘みを感じるスキムミルクのような香りになり、ブドウ糖やインスタントコーヒーを加えて好みにアレンジするファンが多い商品です。",
      recommendFor: ["無添加プロテインを長年愛用したい人", "甘さを一切求めない人", "自分好みに味を調整したい人"],
      // 提供いただいたHTMLの画像は楽天側の汎用代替画像(default_image.gif)だったため、画像は元の直リンクのままにしています
      image: "https://shop.r10s.jp/aswel/cabinet/protein/imgrc0126076334.jpg",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/5695945b.eefe3c3c.5695945c.08d6b6e6/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Faswel%2Fbwwpn01%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIxMDB4MTAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 3,
      rank: 3,
      brand: "食はこ（食の方舟）",
      name: "WPIホエイプロテイン ノンフレーバー",
      type: "WPI（ホエイアイソレート）",
      volume: "1kg／3kg",
      price: "6,880円前後",
      freeFrom: ["完全無添加", "人工甘味料不使用", "ノンフレーバー"],
      tags: ["高たんぱく", "WPI", "国内発送"],
      color: "#3F6B3D",
      tagline: "余計な風味付けを一切しない、完全無添加のWPIタイプホエイプロテイン",
      features: [
        "乳清をろ過して純度を高めたWPI（アイソレート）製法で、無添加ながら高たんぱくを実現",
        "アミノ酸スコア100で、必須アミノ酸をバランスよく摂取できる",
        "香料・甘味料を含まないノンフレーバー設計で、料理やドリンクへのアレンジもしやすい",
        "1kg・3kg（1kg×3袋）から選べ、まとめ買いにも対応"
      ],
      aroma:
        "無香料のため、乳清たんぱく由来のかすかな乳の香りのみが感じられます。強い主張がなく、コーヒーやきなこ、はちみつなど好きな香りを自由に足しやすいタイプです。",
      recommendFor: ["高たんぱく×無添加を両立したい人", "料理にもアレンジしたい人", "まとめ買いでコスパも重視したい人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/569594d8.2fe84591.569594d9.1f6e3228/?me_id=1367974&item_id=10000230&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fshokunohakobune%2Fcabinet%2F06336112%2F06513847%2F08235896%2Fimgrc0099712947.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/569594d8.2fe84591.569594d9.1f6e3228/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshokunohakobune%2Fwpi3%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 4,
      rank: 4,
      brand: "LOHAStyle（ロハスタイル）",
      name: "グラスフェッド ホエイプロテイン",
      type: "WPC（ホエイコンセントレート）",
      volume: "1kg",
      price: "4,870円前後",
      freeFrom: ["香料無添加", "着色料不使用", "保存料不使用", "人工甘味料不使用"],
      tags: ["モンドセレクション受賞", "グラスフェッド", "Non-GMO"],
      color: "#5B8C3E",
      tagline: "モンドセレクション最高金賞を受賞した実績もある、糖質制限専門店発のグラスフェッドプロテイン",
      features: [
        "牧草飼育乳牛100%の乳清から抽出したグラスフェッドホエイを使用",
        "香料・着色料・保存料・人工甘味料をすべて無添加とした処方",
        "遺伝子組み換え原料を使わないNon-GMO仕様",
        "プレーンのほかカカオやバニラなど、天然由来の甘味料を使ったフレーバーも選べる"
      ],
      aroma:
        "無添加のプレーンタイプは、練乳のようなほのかな甘さを感じるミルキーな香りが特徴。強い香料を使っていないぶん、牛乳や豆乳で割ると素材そのものの香りが引き立ちます。",
      recommendFor: ["受賞歴のある商品で安心感を重視したい人", "グラスフェッド原料にこだわりたい人", "無添加とフレーバーの両方を選びたい人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/56959547.4e60b6a2.56959548.b789cf62/?me_id=1333424&item_id=10000090&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Flohas-s%2Fcabinet%2Fshohin%2Flohasports%2F08866650%2Fimgrc0093498768.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/56959547.4e60b6a2.56959548.b789cf62/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flohas-s%2Fls406%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 5,
      rank: 5,
      brand: "FIXIT（フィックスイット）",
      name: "THINK SIMPLE ホエイプロテイン WPC プレーン",
      type: "WPC（ホエイコンセントレート）",
      volume: "1kg",
      price: "4,320円前後",
      freeFrom: ["人工甘味料不使用", "無香料", "無着色"],
      tags: ["原材料2つだけ", "低糖質", "高タンパク"],
      color: "#8B5E3C",
      tagline: "原材料はたった2つ。シンプルさを突き詰めたコンセプトの「THINK SIMPLE」シリーズ",
      features: [
        "たんぱく質含有量80%以上を確保しながら、人工甘味料・無香料・無着色を実現",
        "原材料表示がシンプルで、何が入っているか一目でわかる設計",
        "低糖質・低脂質にこだわり、糖質を気にする人にも選びやすい",
        "プレーンなので、料理やスムージーへのアレンジがしやすい"
      ],
      aroma:
        "無香料・無着色のため、乳清たんぱくそのものの素朴な香りだけが感じられます。粉のままだとほぼ無臭に近く、牛乳や豆乳と合わせるとほんのりミルキーな香りに変わります。",
      recommendFor: ["原材料のシンプルさを最優先したい人", "低糖質を意識したい人", "無添加デビューにも試しやすい価格を求める人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/56959620.718efdda.56959621.6beaef3b/?me_id=1286314&item_id=10002646&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fimport-garden%2Fcabinet%2Ffixit%2Fthinksimplewpc%2Fthumbnails%2Fimgrc0118845948.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/56959620.718efdda.56959621.6beaef3b/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fimport-garden%2Fthinksimple_wpc%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 6,
      rank: 6,
      brand: "ULTORA（ウルトラ）",
      name: "ホエイプロテイン WPC/WPI",
      type: "WPC／WPI（ブレンド）",
      volume: "810g／390g",
      price: "5,940円前後",
      freeFrom: ["人工甘味料不使用"],
      tags: ["楽天総合1位受賞歴", "フレーバー豊富", "飲みやすさ重視"],
      color: "#5B8C3E",
      tagline: "楽天市場で総合1位を獲得したこともある、飲みやすさと人工甘味料不使用を両立したブランド",
      features: [
        "人工甘味料を使わずに飲みやすさを追求した独自のフレーバー設計",
        "抹茶・チョコ・ストロベリーなど、無添加ラインの中でも味のバリエーションが豊富",
        "溶けやすさにこだわった粒子設計で、ダマになりにくい",
        "美容や置き換えを意識したビタミン配合タイプも選べる"
      ],
      aroma:
        "フレーバーごとに香りづけがされているぶん、無香料タイプに比べると華やかな香り立ち。抹茶味は茶葉らしい香ばしさ、ストロベリー味は甘酸っぱいフルーティな香りが楽しめます。",
      recommendFor: ["人工甘味料は避けつつ味も楽しみたい人", "溶けやすさを重視したい人", "初めて無添加系プロテインを試す人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/5695967e.dd422a30.5695967f.0807780a/?me_id=1393415&item_id=10000001&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fultora%2Fcabinet%2F260219_ul0001_cpn10.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/5695967e.dd422a30.5695967f.0807780a/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fultora%2Ful0001%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 7,
      rank: 7,
      brand: "GronG（グロング）",
      name: "ホエイプロテイン100 WPI CFM製法 ナチュラル",
      type: "WPI（ホエイアイソレート・CFM製法）",
      volume: "3kg",
      price: "23,480円前後",
      freeFrom: ["甘味料無添加", "香料無添加"],
      tags: ["高たんぱく質89%", "CFM製法", "大容量"],
      color: "#3F6B3D",
      tagline: "たんぱく質含有率89%を誇る、CFM製法採用の無添加WPIプロテイン",
      features: [
        "1食（29g）あたりたんぱく質25.8gと、WPIならではの高い含有率を実現",
        "乳清をゆるやかにろ過するCFM製法で、たんぱく質の質を保ちながら精製",
        "甘味料・香料を無添加とし、素材本来の風味を残している",
        "3kgの大容量タイプで、日常的に多めに摂取したい人にも対応"
      ],
      aroma:
        "無香料のため香りの主張は控えめですが、WPI特有の軽やかで雑味の少ない乳の香りが感じられます。牛乳よりも水で割ったほうが、すっきりとした香り立ちを楽しめます。",
      recommendFor: ["含有率の高さを最優先したい人", "大容量でコスパよく続けたい人", "無添加とWPIの両方を求める人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/56957b7c.11d6653e.56957b7d.6fdd06a9/?me_id=1384858&item_id=10000430&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fgrong%2Fcabinet%2Fitemstorage%2Fgs0399_r1_250821.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/56957b7c.11d6653e.56957b7d.6fdd06a9/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgrong%2Fgrong-523%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 8,
      rank: 8,
      brand: "食はこ（食の方舟）",
      name: "ホエイプロテイン ナチュラル",
      type: "WPC（ホエイコンセントレート）",
      volume: "1kg／3kg／5kg",
      price: "3,680円前後",
      freeFrom: ["完全無添加", "保存料不使用", "人工甘味料不使用"],
      tags: ["国内製造", "コスパ良好", "大容量対応"],
      color: "#8B5E3C",
      tagline: "1kgから5kgまで選べる、完全無添加・国内製造のスタンダードなホエイプロテイン",
      features: [
        "1食（27g）あたりたんぱく質21.06gを含む、無添加としては標準的な含有率",
        "保存料不使用で、国内製造による品質管理を実施",
        "1kg・3kg・5kgと容量展開が幅広く、消費ペースに合わせて選びやすい",
        "アミノ酸スコア100で必須アミノ酸をバランスよく含む"
      ],
      aroma:
        "香料を使っていないため、乳清たんぱく由来のあっさりとした香りが中心です。甘みはほとんどなく、豆乳や牛乳と合わせることでまろやかな香りに変化します。",
      recommendFor: ["まずは無添加プロテインを試してみたい人", "容量を選んで購入したい人", "コスパも重視したい人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/569594d8.2fe84591.569594d9.1f6e3228/?me_id=1367974&item_id=10000153&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fshokunohakobune%2Fcabinet%2F06336112%2F06513847%2Ftop-1_5kg.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/569594d8.2fe84591.569594d9.1f6e3228/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshokunohakobune%2Fhoei1000-5%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 9,
      rank: 9,
      brand: "自然の館（tive）",
      name: "tive プロテイン ホエイ&ソイ Wプロテイン",
      type: "ホエイ・ソイ配合",
      volume: "200g／500g",
      price: "3,400円〜6,640円",
      freeFrom: ["人工甘味料不使用", "保存料不使用"],
      tags: ["女性向け", "フレーバー豊富", "ビタミン11種配合"],
      color: "#5B8C3E",
      tagline: "人工甘味料・保存料は使わず、ビタミン11種も一緒に摂れる女性向けWプロテイン",
      features: [
        "ホエイプロテインとソイプロテインをW配合し、腹持ちと飲みやすさを両立",
        "人工甘味料・保存料を使わず、ビタミン11種類を配合したオールインワン設計",
        "抹茶やチョコなど、天然由来の甘みを活かしたフレーバー展開",
        "200g・500gから選べ、まずは少量から試しやすい"
      ],
      aroma:
        "フレーバーによって香りの個性がはっきりしており、チョコレート系は甘くまろやかなカカオの香り、抹茶系は茶葉の爽やかな香りが楽しめます。人工甘味料特有のケミカルな後味は控えめです。",
      recommendFor: ["女性向けの美容成分もまとめて摂りたい人", "無添加とフレーバーのバランスを取りたい人", "少量パックから試したい人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/5695989a.96f2c231.5695989b.3a4c3b7d/?me_id=1207342&item_id=10007790&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fshizennoyakata%2Fcabinet%2Fitem_img%2Fsaleitem%2Fn55of_tive2607n.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/5695989a.96f2c231.5695989b.3a4c3b7d/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshizennoyakata%2Fprotein%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    },
    {
      id: 10,
      rank: 10,
      brand: "食はこ（食の方舟）",
      name: "ソイプロテイン ココア風味",
      type: "ソイプロテイン（大豆）",
      volume: "1kg",
      price: "2,830円前後",
      freeFrom: ["人工甘味料不使用"],
      tags: ["ソイプロテイン", "アミノ酸スコア100", "ココア風味"],
      color: "#3F6B3D",
      tagline: "大豆イソフラボンを含むソイプロテインを、人工甘味料不使用のココア風味で飲みやすく",
      features: [
        "大豆由来のソイプロテインで、腹持ちの良さを重視したい人に向いている",
        "人工甘味料を使わずにココア風味に仕上げ、飲みやすさを確保",
        "アミノ酸スコア100で、植物性でも必須アミノ酸をバランスよく摂取できる",
        "1kgで約50回分と、コスパを意識した容量設計"
      ],
      aroma:
        "ココアパウダーを思わせる甘くやさしい香りが中心。大豆特有の青くささは控えめに抑えられており、牛乳や豆乳で割るとココアミルクに近い香りになります。",
      recommendFor: ["ソイプロテインで無添加を探している人", "甘い香りでモチベーションを保ちたい人", "コスパも意識したい人"],
      image: "https://hbb.afl.rakuten.co.jp/hgb/569594d8.2fe84591.569594d9.1f6e3228/?me_id=1367974&item_id=10000148&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fshokunohakobune%2Fcabinet%2F06336112%2F06956091%2Fimgrc0105176072.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
      rakutenUrl: "https://hb.afl.rakuten.co.jp/ichiba/569594d8.2fe84591.569594d9.1f6e3228/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshokunohakobune%2Fchocopro500-2%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIyNDB4MjQwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D"
    }
  ];
  
  // 画像が指定されていない場合の仮画像（今回は全商品に実画像があるため通常は使われません）
  export function placeholderImage(label, bg) {
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>` +
      `<rect width='600' height='600' fill='${bg}'/>` +
      `<text x='300' y='288' font-family='sans-serif' font-size='40' fill='#ffffff' text-anchor='middle' font-weight='700'>${label}</text>` +
      `<text x='300' y='336' font-family='sans-serif' font-size='20' fill='#ffffffb0' text-anchor='middle'>仮画像（差し替え用）</text>` +
      `</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  
  export function getImage(p) {
    return p.image || placeholderImage(p.brand, p.color);
  }
  