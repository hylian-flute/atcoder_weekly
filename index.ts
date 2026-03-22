import { minify } from "terser";

const jsCode = /*js*/ `
  (() => {
    const minContest = 126; // 6問体制になった最初のコンテスト

    // minContest ～ 大体1年前のコンテスト の範囲でコンテストを決定する
    // 年間50回ABCが開かれる前提で、今の日付と基準となるコンテストの日程から1年前の回を見積もる
    const [referenceContest, referenceContestDate] = [
      450,
      new Date(2026, 2, 21, 21),
    ];
    const oneYearAgoContest = Math.floor(
      referenceContest +
        (Date.now() - referenceContestDate.getTime()) / 1000 / 60 / 60 / 24 / 7 -
        50,
    );
    const randomTaskUrl = (taskOptions) => {
      const contest = (
        minContest + Math.floor((oneYearAgoContest - minContest) * Math.random())
      ).toString();
      const task = taskOptions[Math.floor(taskOptions.length * Math.random())];
      return (
        "https://atcoder.jp/contests/abc" +
        contest +
        "/tasks/abc" +
        contest +
        "_" +
        task
      );
    };
    const setAnchor = (id, url) => {
      const a = document.getElementById(id);
      a.href = url;
      a.innerText = url;
    };

    // αはB問題かC問題、βはD問題かE問題から決定
    setAnchor("a", randomTaskUrl(["b", "c"]));
    setAnchor("b", randomTaskUrl(["d", "e"]));
  })();
`;
const minified = await minify(jsCode, {
  mangle: true,
});

const html = `<p>今週の問題はこちら<br>α: <a id="a"></a><br>β: <a id="b"></a></p><script>${minified.code}</script>`;

const bytes = new TextEncoder().encode(html);
const base64 = btoa(String.fromCharCode(...bytes));
const dataUri = `data:text/html;charset=UTF-8;base64,${base64}`;

console.log(dataUri);
