'use strict';
(() => {
  const el = id => document.getElementById(id);
  const fp = 'https://fukugyo-check.jp/wp-content/uploads/';
  const article = 'https://fukugyo-check.jp/';
  const data = 'https://sidejob-databank.jp/';
  const pages = [
    {
      key:'portal', title:'在宅WORKの比較表', section:'ポータル', label:'報道と別資料を照合',
      lead:el('lead').textContent, stamp:'点数と星は推定',
      caption:'順位をタップして、遷移先の推定図を表示できます。',
      facts:[
        ['映像で読める部分','上部のオレンジの丸、青い帯、3件の掲載名は番組の画面を基にしました。小さな広告は、後の資料を使って描き直しています。'],
        ['点数の下にあったと考えられる欄','別資料では「総合評価」のすぐ下が100・98・96点。その次が「カンタン度」で、星は5・5・4です。初版で仮置きした「ポイント」欄は外しました。'],
        ['星の下は未確認','別資料の見出しは「おすすめランキング」です。番組とは見出しも掲載名も違うため、星より下や4位以降の内容は補っていません。']
      ],
      refs:[
        ['報道','2025.11.14　番組の画面','./assets/original.jpg','ABEMA NEWS','https://abema.tv/video/episode/89-98_s30_p241?resumeTime=130','画面下のアドレス欄と、3件の掲載名を確認できます。'],
        ['3月30日','2026.03.30　3位はVega',fp+'2026/03/mail-img1.webp','副レポ',article+'mail/','3枚とも同じ順の図柄です。ランキングの見出しと掲載名は異なります。'],
        ['3月31日','2026.03.31　3位はAltair',fp+'2026/03/editline-img6.webp','副レポ',article+'editline/','赤い枠と矢印は引用元の注記。3位の図柄と掲載名を確認できます。'],
        ['4月2日','2026.04.02　星の並び',fp+'2026/04/shien-img7.webp','副レポ',article+'shien/','3件の点数と「カンタン度」の星5・5・4が見えます。赤枠は引用元の注記です。']
      ], initial:3
    },
    {
      key:'rank1', section:'1位', name:'ニモカノエ', art:'first',
      title:'家族の絵と「簡単副業」', label:'遷移先の推定',
      lead:'桃色の背景に、赤ちゃんを抱く家族。別のランキングで1位だった「ラクマーチ」の画像と、その記事が紹介する広告の上部がよく似ています。',
      stamp:'別資料から推定', caption:'家族の絵と登録欄の配置を図解。下段の手順は別資料の要約です。',
      alt:'1位の広告候補。家族の絵、左のNo.1表示、緑色の登録欄、その下の手順をまとめた図',
      facts:[
        ['番組の画像との共通点','左下に「No.1」、右上に緑の吹き出し、右下に家族の絵が入ります。桃色の枠の下には2行の説明があります。'],
        ['別資料で見える続き','1日15分とする説明の後、案内役のイラストと緑のLINE登録欄が並びます。別の記事にも同じ絵と、登録・作業・入金を並べた説明があります。'],
        ['照合の限界','「ニモカノエ」の文字は参照先の広告には見当たりません。広告画像が似ていても、リンク先やLINEの相手は特定できません。']
      ],
      refs:[
        ['比較表','1位の掲載名はラクマーチ',fp+'2026/03/mail-img1.webp','副レポ',article+'mail/','2026年3月30日の表示。家族の絵は1位の左端です。'],
        ['冒頭','家族の絵と緑の登録欄',fp+'2026/03/mail-img2.webp','副レポ',article+'mail/','同記事で紹介された広告の画面です。'],
        ['別記事','同じ構図を掲載した別記事',data+'images/universe-trendtracker-ad.webp','副業データバンク',data+'universe-trendtracker/','別の広告でも同じ図柄が使われています。'],
        ['手順','登録から入金までの説明',data+'images/universe-trendtracker-step.webp','副業データバンク',data+'universe-trendtracker/','別記事に残る下段の例。番組の広告に同じ説明があったかは分かりません。']
      ],initial:1
    },
    {
      key:'rank2', section:'2位', name:'スキマ副業', art:'second',
      title:'三色の輪と「0円副業」', label:'遷移先の推定',
      lead:'右側にスマホを持つ女性、左側に三色の輪。別の比較表で2位の「スキマタイム」を囲んだ記事には、同じ構図の広告とその続きが残っています。',
      stamp:'別資料から推定',caption:'冒頭と下の説明をつないだ図。参照画像の赤い囲みは省いています。',
      alt:'2位の広告候補。スマホを持つ人物と三色の輪、3つの特徴、赤いリボン、緑の登録欄の順に配置した図',
      facts:[
        ['番組の画像との共通点','左上の金色のマーク、ピッタリの文字、右手側のスマホ、下端の黄・桃・緑の丸が重なります。'],
        ['別資料で見える続き','3つの丸には作業時間、報酬、初心者向けの説明が入ります。次の画像は女性が左側に移り、上から赤いリボン、青い見出し、緑の登録欄が並びます。'],
        ['「0円」の後に出てくる費用','この記事の筆者は、登録後に30日後の24,800円の支払いを案内されたと記しています。番組の被害者に対する請求額はこの記録からは分かりません。']
      ],
      refs:[
        ['比較表','2位の掲載名はスキマタイム',fp+'2026/04/shien-img7.webp','副レポ',article+'shien/','2026年4月2日の表示。2位の広告が赤枠で示されています。'],
        ['冒頭','三色の輪と3つの特徴',fp+'2026/04/shien-img8.webp','副レポ',article+'shien/','見出しも下段も読める資料。赤枠は記事側が加えたものです。'],
        ['続き','赤いリボンと緑の登録欄',fp+'2026/04/shien-img9.webp','副レポ',article+'shien/','画像の上端に、ひとつ前の資料の3色の丸の下端も映っています。']
      ],initial:1
    },
    {
      key:'rank3', section:'3位', name:'ブラッシュ', art:'third',
      title:'青い「START」と4色の欄', label:'遷移先に異なる候補あり',
      lead:'左側の人物と青い英字、下の4色の欄が一致する資料が見つかりました。3位を示す記事には違う構図も載っており、遷移後の特定には至りません。',
      stamp:'図柄から推定',caption:'図柄に近い資料を基に上部だけを復元。年の表示は省略しました。',
      alt:'3位の広告候補。左の人物と丸い印、右の青いSTART表示の下に4色の説明を配置した図',
      facts:[
        ['図柄から読める部分','人物は画面左。右側に赤い2行と青い「START」、下に桃・水色・橙・緑の4つの欄があります。年の表示は資料によって異なります。'],
        ['同じ欄に3種類の掲載名','3月30日のVega、翌日のAltair、4月2日のCanopusは、いずれも同じ構図です。掲載名だけでリンク先を決められません。'],
        ['別のデザインが混在','3位を赤枠で示す記事の次の画像は、女性の右に「1日10分」とある別の構図です。記事には切り替わる瞬間やURLがなく、この2枚はつないでいません。']
      ],
      refs:[
        ['比較表','3位の掲載名はAltair',fp+'2026/03/editline-img6.webp','副レポ',article+'editline/','2026年3月31日の表示。3位に赤い囲みと矢印があります。'],
        ['類似画像','青いSTARTと4色の欄','https://i0.wp.com/tomiyaishii.com/wp-content/uploads/2026/02/sumaho1.webp?fit=420%2C406&ssl=1','ここがヘンだよ情報商材','https://tomiyaishii.com/2026/02/07/sumaho-hukugyou/','別記事の画像。丸い印は2023年版と読め、番組の掲載年とは異なります。'],
        ['別年','2022年の別記事の部分画像','https://perpetual-income01.com/wp-content/uploads/2022/09/20220928ichigopem-780x500.jpg','永遠の継続収入を目指すブログ','https://perpetual-income01.com/ichigo-pem','青い文字と女性の構図が、過去の別記事にも見られます。'],
        ['不一致','同じ記事に載る別の構図',fp+'2026/03/editline-img1.webp','副レポ',article+'editline/','3位を赤枠で示した記事の別画像。人物、背景、見出し、4つの欄の形が異なります。']
      ],initial:1
    }
  ];
  const icon = id => '<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
  const tabs = [...document.querySelectorAll('.locations a')];
  const panel = el('evidence'), modal = el('big'), holder = el('picture');
  const plain = (tag,text,cls) => {
    const node = document.createElement(tag);
    node.textContent=text;
    if(cls)node.className=cls;
    return node;
  };
  function link(label,url,cls) {
    const a=plain('a',label,cls);
    a.href=url; a.target='_blank'; a.rel='noreferrer noopener';
    a.insertAdjacentHTML('beforeend',icon('link'));
    return a;
  }
  let page, current, selected, onSource = false;
  function drawNotes() {
    panel.replaceChildren();
    if (current) {
      const strip=plain('div','','identity');
      const fragment=plain('span','','ad-pic ad'+(current-1));
      fragment.setAttribute('aria-hidden','true');
      const name=plain('div','番組の掲載名');
      name.append(plain('b',page.section+'　'+page.name));
      strip.append(fragment,name,plain('strong','URL 未確認'));
      panel.append(strip);
    }
    const boxes=plain('dl','','clues');
    page.facts.forEach(([title,body],i)=>{
      const group=plain('div',''),dt=plain('dt',title);
      dt.prepend(plain('span','0'+(i+1)));
      group.append(dt,plain('dd',body));boxes.append(group);
    });
    panel.append(boxes);
    const h=plain('h2','照合に使った画像');
    const list=plain('div','','citations');
    page.refs.forEach((ref,i)=>{
      const b=plain('button','');
      b.type='button';
      b.append(plain('span',ref[3]),plain('strong',ref[1]));
      b.insertAdjacentHTML('beforeend',icon('enlarge'));
      b.addEventListener('click',()=>{showImage(i);focusBoard()});
      list.append(b);
    });
    panel.append(h,list,plain('p','参照画像は検証用です。外部の掲載元には独自の勧誘や広告が含まれる場合があります。','note'));
    const next=pages[(current+1)%pages.length],a=plain('a',next.name ? next.section+'　'+next.name+'の復元図へ':'ポータルの復元図に戻る','primary forward');
    a.href='#'+next.key;a.insertAdjacentHTML('beforeend',icon('ar'));panel.append(a);
  }
  function focusBoard() {
    const board=document.querySelector('.board');
    if(board.getBoundingClientRect().top<58 || matchMedia('(max-width: 840px)').matches)board.scrollIntoView({block:'start',behavior:'instant'});
  }
  function setMode(which) {
    onSource=which;
    el('mock').setAttribute('aria-pressed',String(!which));
    el('sourceMode').setAttribute('aria-pressed',String(which));
    el('sourcesBar').hidden=el('external').hidden=!which;
    el('portalView').hidden=which||current!==0;
    el('adView').hidden=which||current===0;
    holder.classList.toggle('original',which);
    holder.classList.toggle('is-portal',!which&&!current);
    [...panel.querySelectorAll('.citations button')].forEach((b,i)=>b.setAttribute('aria-pressed',String(which&&i===selected)));
  }
  function stamp(left,right) {
    el('stamp').replaceChildren(document.createTextNode(left),plain('span',right));
  }
  function showDrawing() {
    setMode(false);
    el('external').replaceChildren();
    stamp('検証用の復元図',page.stamp);
    el('screenNote').textContent=page.caption;
  }
  function showImage(i) {
    selected=i;
    setMode(true);
    const [label,title,path,pub,url,note]=page.refs[i];
    stamp(pub,current===0&&i===0?'番組の実画面':'別資料・'+label);
    [...el('sourcesBar').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    const photo=new Image();
    photo.referrerPolicy='no-referrer';
    photo.alt=title;
    const ext=el('external');
    const status=plain('p','参照画像を読み込み中…','status');
    ext.replaceChildren(status,photo);
    photo.onload=()=>status.remove();
    photo.onerror=()=>{
      status.textContent='画像を読み込めませんでした。下の「出典記事」からも確認できます。';
      photo.remove();
    };
    photo.src=path;
    const cap=el('screenNote');
    cap.replaceChildren(plain('b',title),plain('span',note));
    const links=plain('div','','media-links');
    links.append(link('画像を開く',path),link('出典記事',url));
    cap.append(links);
  }
  function go(index) {
    current=index;
    page=pages[index];
    selected=page.initial;
    if(modal.open)closeZoom();
    el('sourcesBar').replaceChildren();
    page.refs.forEach(([label],i)=>{
      const b=plain('button',label);
      b.type='button'; b.addEventListener('click',()=>showImage(i));el('sourcesBar').append(b);
    });
    document.title=(index?page.section+' '+page.name:'ポータル')+'の復元と照合｜在宅WORK';
    el('label').replaceChildren(document.createTextNode(index?page.section+'　'+page.name:'在宅WORK'),plain('span',''),document.createTextNode(page.label));
    el('heading').textContent=page.title;
    el('lead').textContent=page.lead;
    tabs.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(index){
      el('adView').src='./assets/'+page.art+'.svg';
      el('adView').alt=page.alt;
    }
    drawNotes();
    showDrawing();
    window.scrollTo({top:0,behavior:'instant'});
  }
  const drawing=holder.parentNode;
  function closeZoom(){
    drawing.appendChild(holder);
    document.body.classList.remove('lock');
    if(modal.open)modal.close();
  }
  el('zoom').addEventListener('click',()=>{
    el('bigtitle').textContent=page.section+'　'+(onSource?page.refs[selected][0]:'検証用の復元図');
    el('widePic').appendChild(holder);document.body.classList.add('lock');
    modal.showModal();el('widePic').scrollTop=0;
  });
  el('close').addEventListener('click',closeZoom);
  modal.addEventListener('cancel',e=>{e.preventDefault();closeZoom()});
  modal.addEventListener('click',e=>{if(e.target===modal)closeZoom()});
  el('mock').addEventListener('click',showDrawing);
  el('sourceMode').addEventListener('click',()=>showImage(selected));
  const active=()=>Math.max(0,pages.findIndex(p=>'#'+p.key===location.hash));
  window.addEventListener('hashchange',()=>go(active()));
  tabs.forEach((a,i)=>a.addEventListener('click',e=>{
    if(current===i){e.preventDefault();go(i)}
  }));
  document.querySelectorAll('[data-ref]').forEach(b=>b.addEventListener('click',()=>{
    if(current!==0)history.pushState(null,'','#portal');
    go(0);showImage(Number(b.dataset.ref));focusBoard();
  }));
  go(active());
})();
