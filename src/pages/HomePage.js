import React, { useEffect, useMemo } from "react";
import { PRODUCTS, getImage } from "../data/products";

function rankClass(rank) {
  if (rank === 1) return "gold";
  if (rank === 2) return "silver";
  if (rank === 3) return "bronze";
  return "";
}

function HomePage() {
  useEffect(() => {
    document.title = "【2026年最新】人工甘味料不使用・無添加プロテインおすすめランキング TOP10";
    const meta = document.getElementById("meta-desc");
    if (meta) {
      meta.setAttribute(
        "content",
        "楽天市場で販売されている人工甘味料不使用・無添加のプロテイン10商品を比較したおすすめランキングです。成分のシンプルさや飲みやすさをもとに厳選して紹介します。"
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const sorted = useMemo(() => [...PRODUCTS].sort((a, b) => a.rank - b.rank), []);

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">ADDITIVE-FREE PROTEIN RANKING 2026</p>
          <h1>【2026年最新】人工甘味料不使用・無添加プロテインおすすめランキング TOP10</h1>
          <p className="lead">
            人工甘味料や香料、保存料などの添加物が気になる人向けに、楽天市場で販売されている「人工甘味料不使用・無添加」のプロテインを厳選し、ランキング形式でまとめました。プレーンタイプから天然甘味料を使ったフレーバー付きまで幅広く紹介しています。
          </p>

          <div className="disclaimer-box">
            ※当サイトのランキングは、楽天市場内で販売されている主要プロテインの中から「人工甘味料不使用・無添加」に該当する商品を厳選し、人気度や成分特徴を元に独自に順位付けしています。
          </div>

          <div className="criteria">
            <div className="criteria-item">
              <div className="num">POINT 01</div>
              <div className="label">人工甘味料・添加物の少なさ</div>
            </div>
            <div className="criteria-item">
              <div className="num">POINT 02</div>
              <div className="label">楽天市場での人気度・口コミ</div>
            </div>
            <div className="criteria-item">
              <div className="num">POINT 03</div>
              <div className="label">続けやすさ・使いやすさ</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ranking-section">
        <div className="wrap">
          <ol className="ranking-list" aria-label="無添加プロテインランキング">
            {sorted.map((p) => (
              <li key={p.id} className="rank-card spec-frame">
                <div className="rank-card-inner">
                  <div className={`rank-num ${rankClass(p.rank)}`}>
                    <span className="n">{p.rank}</span>
                    <span className="l">RANK</span>
                  </div>
                  <a className="rank-thumb" href={`#/product/${p.id}`} aria-label={`${p.name}の詳細を見る`}>
                    <img src={getImage(p)} alt={`${p.name}のパッケージ画像`} loading="lazy" />
                  </a>
                  <div className="rank-body">
                    <div className="brand">{p.brand}</div>
                    <h2 className="name">
                      <a href={`#/product/${p.id}`}>{p.name}</a>
                    </h2>

                    <div className="freefrom-row">
                      {p.freeFrom.slice(0, 3).map((f) => (
                        <span className="freefrom-badge" key={f}>
                          <span className="leaf">🌿</span>
                          {f}
                        </span>
                      ))}
                    </div>

                    <p className="tagline">{p.tagline}</p>
                    <div className="chip-row">
                      {p.tags.map((t) => (
                        <span className="chip" key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="stat-row">
                      <div className="stat">
                        タイプ
                        <strong>{p.type}</strong>
                      </div>
                      <div className="stat">
                        参考価格
                        <strong>{p.price}</strong>
                      </div>
                      <a href={`#/product/${p.id}`} className="cta-link">
                        詳しく見る ›
                      </a>
                      <a
                        href={p.rakutenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rakuten-btn rakuten-btn-small"
                      >
                        楽天で見る
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
