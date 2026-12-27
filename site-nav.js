/* Bio-Wiki 全站專題目錄（方案 A 學科折疊 ＋ 方案 C 搜尋與快捷篩選膠囊）
 * 單一真相來源：未來新增專題只需在下方 BIO_WIKI_CATEGORIES 新增一筆資料，全站所有頁面自動同步。
 */
(function () {
  var BIO_WIKI_CATEGORIES = [
    {
      id: 'b0-ch1',
      icon: '📗',
      name: '必修 Ch1 細胞的構造與功能',
      shortName: '必修 Ch1',
      items: [
        {
          href: 'definition-of-life.html',
          title: '教科書怎麼判斷一個東西是不是生命？',
          tag: '1-1',
          keywords: '｜課本 必修 1-1 1-1 細胞的構造（1-1.1 細胞學說／1-1.2 形態與功能／1-1.3 原核與真核）'
        },
        {
          href: 'chromatin-chromosome-spindle-staining.html',
          title: '紡錘絲為什麼「不能被染色」？',
          tag: '1-3.1',
          keywords: '染色質 染色體 紡錘絲 chromatin chromosome achromatin achromatic threads spindle fiber 佛萊明 弗萊明 Walther Flemming Waldeyer 核染劑 nuclear stains 染色像 無色像 染色體疆域 chromosome territories 布料 衣服 間期 分裂期 Campbell Alberts Lodish Becker ｜課本 必修 1-3.1 1-3.1 染色體與染色質'
        },
        {
          href: 'chromatin.html',
          title: '平時叫染色質，分裂期才叫染色體？',
          tag: '1-3.1',
          keywords: '染色質 染色體 chromatin chromosome 間期 分裂期 組蛋白 核小體 Lodish Alberts Cox Becker Weaver Pierce Brooker ｜課本 必修 1-3.1 1-3.1 染色體與染色質'
        },
        {
          href: 'sister-chromatids-terminology.html',
          title: '「姊妹染色體」這個說法對嗎？',
          tag: '1-3.1',
          keywords: '｜課本 必修 1-3.1 1-3.1 染色體與染色質'
        },
        {
          href: 'plant-telophase-phragmoplast.html',
          title: '植物細胞到了末期，紡錘絲還在嗎？',
          tag: '1-3.2',
          keywords: '｜課本 必修 1-3.2 1-3.2 細胞週期與有絲分裂'
        },
        {
          href: 'prokaryote-binary-fission.html',
          title: '細菌會進行有絲分裂嗎？',
          tag: '1-3.2',
          keywords: '｜課本 必修 1-3.2 1-3.2 細胞週期與有絲分裂'
        },
        {
          href: 'homologs-diploid-aabb-crossover.html',
          title: 'AaBb × AaBb 自交，怎麼看出有沒有互換？',
          tag: '1-3.3',
          keywords: '同源染色體 雙套 二倍體 2n 倍性 ploidy 姊妹染色分體 AaBb 互換 crossing over 連鎖 linkage 順式 反式 9:3:3:1 3:1 1:2:1 試交 甜豌豆 羅東高中 教甄 Campbell Pierce Solomon Goldberg Klug ｜課本 必修 1-3.3 1-3.3 減數分裂與配子形成'
        },
        {
          href: 'xy-synapsis-crossing-over.html',
          title: 'X 與 Y 差那麼多，減數分裂時會聯會嗎？',
          tag: '1-3.3',
          keywords: 'XY染色體 性染色體 聯會 互換 易位 偽體染色體區 PAR PAR1 PAR2 MSY SRY XX男性 XY女性 四分體 二分體 二聯染色體 二價體 bivalent tetrad 23個四分體 高中易讀版 Goldberg Klug Pierce Brooker Campbell Solomon Raven Kandel ｜課本 必修 1-3.3 1-3.3 減數分裂與配子形成'
        },
        {
          href: 'oogenesis-interphase-dyad.html',
          title: '初級卵母細胞沒有經過間期嗎？',
          tag: '1-3.3',
          keywords: '卵原細胞 oogonia 初級卵母細胞 primary oocyte 卵子生成 oogenesis 間期 interphase S期 DNA複製 出生後已複製 男女對照 2n 4C 4a 二分體 dyad 四分體 tetrad 單分體 monad 聯會 synapsis 前期I 雙線期 減數分裂 高中生 Vander Sherwood Pierce Gilbert Campbell Alberts Becker Hickman Brooker Hill ｜課本 必修 1-3.3 1-3.3 減數分裂與配子形成'
        }
      ]
    },
    {
      id: 'b0-ch2',
      icon: '📗',
      name: '必修 Ch2 生殖與遺傳',
      shortName: '必修 Ch2',
      items: [
        {
          href: 'incomplete-dominance-vs-codominance.html',
          title: '紅白相間的花，算等顯性嗎？',
          tag: '2-1.2',
          keywords: '不完全顯性 中間型遺傳 等顯性 共顯性 incomplete dominance codominance 紫茉莉 金魚草 粉紅花 紅白相間 紅白斑點 山茶花 沙毛牛 roan 短角牛 小扁豆 玳瑁貓 三花貓 X染色體去活化 轉位子 花斑玉米 嵌合體 葉綠體母系遺傳 Campbell Pierce Brooker Solomon Goldberg ｜課本 必修 2-1.2 2-1.2 孟德爾遺傳法則的延伸'
        },
        {
          href: 'wheat-polygenic.html',
          title: '三對基因控制小麥粒色，F₂ 會有幾種顏色？',
          tag: '2-1.2',
          keywords: '小麥穀粒顏色 多基因遺傳 polygenic inheritance 累加模型 additive model 數量性狀 二項式分佈 Nilsson-Ehle Campbell Pierce ｜課本 必修 2-1.2 2-1.2 孟德爾遺傳法則的延伸'
        },
        {
          href: 'sickle-cell-dominance.html',
          title: '鐮刀型貧血是顯性、隱性還是等顯性？',
          tag: '2-1.2',
          keywords: '鐮刀型貧血 sickle cell 不完全顯性 中間型遺傳 等顯性 共顯性 codominance incomplete dominance 血紅素 HbA HbS Campbell Goldberg Griffiths Brooker ｜課本 必修 2-1.2 2-1.2 孟德爾遺傳法則的延伸'
        },
        {
          href: 'gene-allele-dna-chromosome.html',
          title: '遺傳因子、基因、等位基因差在哪？',
          tag: '2-2.1',
          keywords: '遺傳因子 基因 等位基因 DNA 染色體 allele gene chromosome 孟德爾 分子生物學 大同代理 教甄口試 ｜課本 必修 2-2.1 2-2.1 遺傳的染色體學說'
        },
        {
          href: 'meiosis-i-mendel-laws.html',
          title: '分離律和獨立分配律為什麼發生在減數分裂 I？',
          tag: '2-2.1',
          keywords: '減數分裂I 分離律 獨立分配律 自由配合律 同源染色體 姊妹染色分體 二分體 聯會 四分體 二價體 互換 單一細胞兩種配子 遺傳的染色體學說 薩登 包法利 摩根 互交 精卵 細胞核 PCK 教甄 Campbell Alberts Pierce Solomon Goldberg Becker Lodish ｜課本 必修 2-2.1 2-2.1 遺傳的染色體學說'
        },
        {
          href: 'genetics-terminology-hierarchy.html',
          title: 'DNA、基因、染色質、染色體、基因體，怎麼串成一條線？',
          tag: '2-2.2',
          keywords: 'DNA 基因 等位基因 染色質 染色體 基因體 性狀 表徵 character trait chromatin chromosome genome allele 成功高中 羅東高中 教甄 Campbell Alberts Becker Brooker ｜課本 必修 2-2.2 2-2.2 染色體、DNA 與基因'
        },
        {
          href: 'environment-phenotype-vs-gene-regulation.html',
          title: '環境改變表現型，就是基因調控嗎？',
          tag: '2-2.4',
          keywords: '環境影響表現型 表現型可塑性 phenotypic plasticity 反應規範 norm of reaction 基因調控 繡球花 Hydrangea 土壤 pH 游離鋁 花青素 喜馬拉雅兔 Himalayan 暹羅貓 Siamese 酪胺酸酶 tyrosinase 溫度敏感性等位基因 冰袋實驗 雪靴兔 雪鞋兔 snowshoe hare 荷爾蒙 表觀遺傳 高中必修 龍騰 泰宇 翰林 三民 115新北高中聯招 高中易讀版 Campbell Solomon Sadava Raven Starr Pierce Brooker Hickman Evolution ｜課本 必修 2-2.4 2-2.4 遺傳變異與環境因子影響性'
        },
        {
          href: 'restriction-blunt-vs-sticky-ends.html',
          title: '限制酶切口為什麼有平的，也有突出的？',
          tag: '2-3',
          keywords: '平端 齊平端 鈍端 黏性端 黏性末端 blunt end sticky end cohesive end 5\'突出 3\'突出 overhang 限制酶 restriction enzyme EcoRI HindIII BamHI KpnI HaeIII SmaI EcoRV RsaI 迴文序列 DNA連接酶 磷酸二酯鍵 氫鍵 重組DNA Goldberg Alberts Becker Sadava Lehninger 高中7版 ｜課本 必修 2-3 2-3 遺傳工程及其應用'
        },
        {
          href: 'plant-gene-transfer-methods.html',
          title: '植物有細胞壁，基因要怎麼送進去？',
          tag: '2-3',
          keywords: '基改植物 基因轉殖植物 農桿菌 根癌農桿菌 Agrobacterium Ti質體 T-DNA vir 冠癭瘤 葉圓片 雙重抗生素 carbenicillin kanamycin 基因槍 粒子轟擊 biolistics 金微粒 鎢微粒 原生質體 protoplast 纖維素酶 電穿孔 electroporation PEG 癒傷組織 callus 全能性 生長素 細胞分裂素 浸花轉形法 Brooker Alberts Taiz Raven Stryer 高中7版 ｜課本 必修 2-3 2-3 遺傳工程及其應用'
        },
        {
          href: 'recombinant-dna-ligase.html',
          title: '雙酶切接入的片段，要用哪些酶切回來？',
          tag: '2-3',
          keywords: '｜課本 必修 2-3 2-3 遺傳工程及其應用'
        },
        {
          href: 'recombinant-dna-bacterial-transformation.html',
          title: '重組 DNA 怎麼穿過細菌的細胞壁與細胞膜？',
          tag: '2-3',
          keywords: '重組DNA 質體 細菌 細胞壁 細胞膜 轉形作用 transformation 人工轉形 勝任細胞 competent 氯化鈣 CaCl2 熱休克 heat shock 電穿孔 electroporation 原生質體 protoplast 溶菌酶 λ噬菌體 10kb Tortora Goldberg Lehninger Wilson Walker Jones Sadava Campbell Brooker ｜課本 必修 2-3 2-3 遺傳工程及其應用'
        }
      ]
    },
    {
      id: 'b0-ch3',
      icon: '📗',
      name: '必修 Ch3 演化與多樣的生物',
      shortName: '必修 Ch3',
      items: [
        {
          href: 'red-queen-hypothesis-examples.html',
          title: '紅皇后假說有哪些實例？',
          tag: '3-1',
          keywords: '紅皇后假說 Red Queen hypothesis Leigh Van Valen 范瓦倫 紐西蘭泥蝸牛 Potamopyrgus antipodarum Lively 秀麗隱桿線蟲 C. elegans Morran 水蚤 Daphnia Pasteuria Decaestecker 綠膿桿菌 Pseudomonas 噬菌體 LKD16 LMA2 Betts 黏液瘤病毒 myxoma 歐洲穴兔 軍備競賽 arms race 表現型配合 杜鵑 粗皮蠑螈 束帶蛇 TTX 日本山茶 山茶象鼻蟲 菊石 海百合 存活曲線 有性生殖 兩倍代價 頻率依存型天擇 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'mendel-and-darwin-intersection.html',
          title: '孟德爾和達爾文有何交集？彼此有互相影響嗎？',
          tag: '3-1',
          keywords: '孟德爾 Mendel 達爾文 Darwin 歷史交集 單向閱讀 融合遺傳 blending inheritance 顆粒式遺傳 particulate inheritance 泛生論 pangenesis 芽球 gemmules 詹金 Fleeming Jenkin 金魚草 雙瓣花 未裁頁 uncut pages 福克 Focke 布魯恩自然史學會會刊 1866 1900 孟德爾學派 生物統計學派 biometricians 現代綜合論 Modern Synthesis Campbell Freeman Futuyma Bergstrom Griffiths Cox Starr Raven Pierce 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'evolution-history-and-theory-status.html',
          title: '演化論奠基於居維葉的災變說嗎？',
          tag: '3-1',
          keywords: '演化論 科學史 布豐 Buffon 居維葉 居維業 Cuvier 災變說 catastrophism 赫頓 Hutton 萊爾 Lyell 地質學原理 均變說 uniformitarianism 拉馬克 Lamarck 馬爾薩斯 Malthus 達爾文 Darwin 科學理論 scientific theory 事實 理論 fact theory 可否證性 falsifiability 重力理論 核心原理 研究前線 Campbell Freeman Sadava Starr Futuyma Bergstrom 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'wallace-why-sent-to-darwin.html',
          title: '為什麼華萊士要把自己的天擇論文章寄給達爾文看？',
          tag: '3-1',
          keywords: '華萊士 Wallace 達爾文 Darwin 1858 特爾納特 Ternate 摩鹿加群島 馬來群島 香料群島 萊爾 Lyell 胡克 Hooker 砂拉越論文 Sarawak Law 1855 通信 correspondence 評閱 evaluate 轉交萊爾 林奈學會 標本採集 貧困家庭 鐵路測量員 Campbell Solomon Starr Bergstrom Hickman Sadava Brooker Begon 翰林 泰宇 龍騰 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'darwin-lyell-malthus-reading.html',
          title: '萊爾怎麼認識達爾文？達爾文怎麼讀到萊爾與馬爾薩斯？',
          tag: '3-1',
          keywords: '萊爾 Lyell 地質學原理 Principles of Geology 馬爾薩斯 Malthus 人口論 Principle of Population 達爾文 Darwin 小獵犬號 HMS Beagle 費茲羅伊 FitzRoy 亨斯洛 Henslow 消遣而讀 for amusement 1831 1836 1838 均變說 生存競爭 倫敦地質學會 摯友 Campbell Hickman Freeman Solomon Starr Sadava Futuyma Bergstrom 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'darwin-delayed-publication.html',
          title: '達爾文回英國後，為什麼等了二十多年才公開演化論？',
          tag: '3-1',
          keywords: '達爾文 Darwin 小獵犬號 HMS Beagle 物種起源 On the Origin of Species 延遲發表 20年 23年 1836 1842 1844 1856 1858 1859 華萊士 Wallace 萊爾 Lyell 胡克 Hooker 赫胥黎 Huxley 藤壺 barnacles 鴿子 宗教爭議 異端 heresy 證據累積 四卷本 摘要 馬修 Matthew 遺跡 Vestiges 愛瑪 Emma 安妮 Annie 早夭 慢性病 查加斯病 Chagas 水療 猩紅熱 Charles Waring Campbell Futuyma Bergstrom Brooker Griffiths Hickman Sadava Raven Solomon 泰宇 全華 翰林 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'darwin-pigeon-breeding-strategy.html',
          title: '達爾文為什麼要育種家鴿，並在第一章先講鴿子？',
          tag: '3-1',
          keywords: '達爾文 Darwin 家鴿 鴿子 pigeon breeding 岩鴿 原鴿 Columba livia 人擇 artificial selection 天擇 natural selection 物種起源 第一章 馴化下的變異 維多利亞 養鴿愛好者 pigeon fanciers 模式系統 model system 初生物種 incipient species 信鴿 鬍鬚鴿 氣囊鴿 扇尾鴿 于宏燦 Bergstrom Freeman Sadava Raven Hickman Starr 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'darwin-biography-family-beagle.html',
          title: '達爾文本來念醫學系？他怎麼登上小獵犬號與家族有何淵源？',
          tag: '3-1',
          keywords: '達爾文 Darwin 生平 愛丁堡醫學院 醫學系 麻醉 手術 劍橋 神學 教士 亨斯洛 Henslow 費茲羅伊 FitzRoy 鼻子形狀 小獵犬號 HMS Beagle 自費 談話伴侶 舅舅 岳父 約書亞 威治伍德 Josiah Wedgwood 瓷器家族 愛瑪 Emma 表姊 表親通婚 近交衰退 祖父 伊拉斯謨斯 Erasmus Darwin Zoonomia 單一生命絲 父親 羅伯特 Robert Darwin 財務優渥 Campbell Sadava Solomon Futuyma Bergstrom Brooker Hickman Raven Griffiths 翰林 高中必修 ｜課本 必修 3-1 3-1 生物的演化'
        },
        {
          href: 'evolution-definition-and-luca-evidence.html',
          title: '所有生物真的有共同祖先嗎？',
          tag: '3-2',
          keywords: '演化定義 微演化 microevolution 巨演化 macroevolution 種化 speciation 個體不演化 族群演化 馴化 acclimatization 適應 adaptation 加拉巴哥中地雀 皂莓蟲 MRSA 婆羅門參 Big Bird 蘋果蛆蠅 共同祖先 LUCA 通用遺傳密碼 L-型胺基酸 Pax6 eyeless 過渡化石 Tiktaalik 內在一致性 水平基因轉移 HGT 纏結的生命網 tangled web of life 生命起源 abiogenesis Campbell Freeman Futuyma ｜課本 必修 3-2 3-2 演化證據與生物分類'
        },
        {
          href: 'human-ape-tail-loss-tbxt.html',
          title: '人類與人猿為什麼沒有尾巴？',
          tag: '3-2',
          keywords: '人類 尾巴 尾骨 coccyx 肛後尾 postanal tail 痕跡構造 vestigial 二次丟失 secondary loss 人猿 Hominoidea TBXT Brachyury 轉位元 Alu 替代剪接 細胞凋亡 同塑性 homoplasy 簡約原則 青蛙 親緣關係樹 Campbell Freeman Raven Futuyma Gilbert ｜課本 必修 3-2 3-2 演化證據與生物分類'
        },
        {
          href: 'amniote-scales-synapomorphy-homology.html',
          title: '「鱗片」真的是羊膜類的共衍徵嗎？',
          tag: '3-2',
          keywords: '羊膜類 amniotes 爬蟲類 Reptilia 共衍徵 synapomorphy 鱗片 scales 角質鱗 表皮鱗 真皮鱗 魚鱗 β-角蛋白 表皮基板 epidermal placodes 毛髮 羽毛 深層同源 龍騰 圖3-18B 親緣關係樹 Campbell Hickman Sadava Freeman Gilbert ｜課本 必修 3-2 3-2 演化證據與生物分類'
        },
        {
          href: 'fungi-slime-mold-sponge-kingdom-history.html',
          title: '真菌、黏菌與海綿的分類演進',
          tag: '3-2',
          keywords: '真菌 黏菌 海綿 多孔動物 三界說 四界說 五界說 二界說 三域系統 海克爾 Haeckel 柯普蘭 Copeland 懷塔克 Whittaker 伍斯 Woese 原生生物界 Protista Protoctista 原核生物界 Monera 菌物界 Fungi 側生動物 Parazoa 後生動物 Metazoa 變形蟲類 Amoebozoa 後鞭毛生物 Opisthokonta 幾丁質 纖維素 吸收型異營 趨同演化 領細胞 領鞭毛蟲 ｜課本 必修 3-2 3-2 演化證據與生物分類'
        }
      ]
    },
    {
      id: 'b1-ch1',
      icon: '🧬',
      name: '選修 I Ch1 細胞的特性',
      shortName: '選I Ch1',
      items: [
        {
          href: 'hydrogen-bonds-weak-interactions-analogies.html',
          title: '可以用「兩塊磁鐵」比喻氫鍵嗎？',
          tag: '1-1',
          keywords: '氫鍵 hydrogen bond 弱交互作用 noncovalent 共價鍵 covalent 磁鐵 磁吸扣 魔鬼氈 Velcro 拉鍊 zipper 靜電吸引 部分電荷 方向性 directionality 累積效應 蛋白質變性 肽鍵 水解 DNA 複製 PCR Campbell Alberts Lehninger Becker 高一必修 ｜課本 選修I 1-1 1-1 細胞的分子組成'
        },
        {
          href: 'lipid-soluble-membrane-transport.html',
          title: '脂肪酸帶負電，怎麼穿過細胞膜？',
          tag: '1-2.1',
          keywords: '｜課本 選修I 1-2.1 1-2.1 細胞膜'
        },
        {
          href: 'trypan-blue-exclusion.html',
          title: '錐蟲藍染色時，為什麼活細胞不會變藍？',
          tag: '1-2.1',
          keywords: '｜課本 選修I 1-2.1 1-2.1 細胞膜'
        },
        {
          href: 'endomembrane-secretory-protein-diagrams.html',
          title: '分泌性蛋白一路被「修飾」了什麼？',
          tag: '1-2.3',
          keywords: '內膜系統 endomembrane system 分泌性蛋白 secretory protein 分泌路徑 secretory pathway 蛋白質修飾 醣基化 glycosylation N-醣基化 雙硫鍵 disulfide PDI 訊號胜肽 訊息肽 signal peptide SRP 粗糙內質網 高基氏體 運輸囊泡 分泌囊泡 胞吐 胰島素原 C胜肽 膜方向性 Campbell Solomon Freeman Alberts Becker Lodish Vander 三民 南一 龍騰 泰宇 翰林 全華 高中必修 選修生物一 ｜課本 選修I 1-2.3 1-2.3 細胞質（胞器、內膜系統、細胞骨架）'
        },
        {
          href: 'cytoskeleton-three-fibers.html',
          title: '微管、中間絲、微絲要怎麼分辨？',
          tag: '1-2.3',
          keywords: '｜課本 選修I 1-2.3 1-2.3 細胞質（胞器、內膜系統、細胞骨架）'
        },
        {
          href: 'prokaryote-protein-modification.html',
          title: '細菌沒有內質網，蛋白質在哪裡修飾？',
          tag: '1-2.3',
          keywords: '｜課本 選修I 1-2.3 1-2.3 細胞質（胞器、內膜系統、細胞骨架）'
        },
        {
          href: 'smooth-er-detoxification.html',
          title: '藥物和毒物為什麼要靠平滑內質網解毒？',
          tag: '1-2.3',
          keywords: '｜課本 選修I 1-2.3 1-2.3 細胞質（胞器、內膜系統、細胞骨架）'
        },
        {
          href: 'liver-regeneration-g0-stem-cells.html',
          title: '肝臟受傷時，先分裂的是幹細胞嗎？',
          tag: '1-3',
          keywords: '肝細胞 肝臟 幹細胞 卵圓細胞 oval cells 肝臟再生 補償性再生 compensatory regeneration hepatostat G0期 靜止期 G1檢查點 限制點 促分裂原 mitogen 抗分裂原 anti-mitogen Rb蛋白 Cdk 週期蛋白 HGF 肝細胞生長因子 ECM Wnt β-catenin IlK WNT5a Hering氏膽管 Campbell Alberts Lodish Becker Gilbert Junqueira ｜課本 選修I 1-3 1-3 細胞增殖、分化、衰老與死亡'
        }
      ]
    },
    {
      id: 'b1-ch2',
      icon: '🧬',
      name: '選修 I Ch2 細胞的代謝與能量',
      shortName: '選I Ch2',
      items: [
        {
          href: 'anabolism-endergonic.html',
          title: '斷鍵要吸能，同化作用為什麼也叫吸能反應？',
          tag: '2-1',
          keywords: '｜課本 選修I 2-1 2-1 細胞的代謝作用'
        },
        {
          href: 'atp-high-energy-bonds.html',
          title: 'ATP 真的有兩個「高能磷酸鍵」嗎？',
          tag: '2-1',
          keywords: '｜課本 選修I 2-1 2-1 細胞的代謝作用'
        },
        {
          href: 'krebs-cycle-atp-or-gtp.html',
          title: '克氏循環產生的到底是 ATP 還是 GTP？',
          tag: '2-2',
          keywords: '克氏循環 檸檬酸循環 Krebs cycle citric acid cycle TCA cycle ATP GTP 琥珀醯輔酶A succinyl-CoA synthetase 同功酶 isozyme 骨骼肌 心肌 肝臟 植物 細菌 核苷二磷酸激酶 NDK 受質層次磷酸化 Stryer Lehninger Campbell Freeman Alberts Taiz Vander 高中課本 114竹科實中 ｜課本 選修I 2-2 2-2 細胞呼吸'
        }
      ]
    },
    {
      id: 'b1-ch3',
      icon: '🧬',
      name: '選修 I Ch3 從染色體到 DNA',
      shortName: '選I Ch3',
      items: [
        {
          href: 'mitotic-crossing-over.html',
          title: '有絲分裂也會互換嗎？為什麼會變成同型合子？',
          tag: '3-1.3',
          keywords: '有絲分裂互換 有絲分裂重組 mitotic crossing-over mitotic recombination 體細胞互換 中節 centromere 雙生斑 雙斑 twin spot Curt Stern 異型合子性喪失 異型接合性喪失 LOH 視網膜母細胞瘤 RB RB1 Rad51 SDSA DSBR 113全國聯招 綜合題 教甄 Goldberg Brooker Weinberg Lodish Cox ｜課本 選修I 3-1.3 3-1.3 連鎖與互換'
        },
        {
          href: 'griffith-transformation.html',
          title: 'R 型菌沒有莢膜，為什麼能接收 S 型菌的 DNA？',
          tag: '3-2',
          keywords: 'Griffith 轉形作用 transformation 肺炎鏈球菌 R型菌 S型菌 莢膜 EndA ComEC RecA 同源重組 單股 DNA Pierce Prescott Klug Cox Weaver ｜課本 選修I 3-2 3-2 攜帶遺傳訊息的分子'
        },
        {
          href: 'dna-chirality.html',
          title: 'DNA 雙螺旋一定是右旋的嗎？',
          tag: '3-3',
          keywords: '｜課本 選修I 3-3 3-3 DNA 的結構'
        }
      ]
    },
    {
      id: 'b1-ch4',
      icon: '🧬',
      name: '選修 I Ch4 DNA 與生物科技',
      shortName: '選I Ch4',
      items: [
        {
          href: 'semiconservative-replication-continuity.html',
          title: '用舊股當模板，就等於半保留複製嗎？',
          tag: '4-1.1',
          keywords: '半保留複製 semiconservative 保留式 conservative 分散式 dispersive 梅舍生 史塔爾 Meselson Stahl 15N 14N 氯化銫 CsCl 密度梯度離心 加熱變性 鹼性梯度 Taylor 蠶豆 姊妹染色分體 Delbruck 解纏 校對 突變 演化 中心法則 PCR 氫鍵 共價鍵 鹼基堆疊 base stacking 高一必修 Campbell Freeman Klug Alberts Cox Brooker Stryer Lehninger ｜課本 選修I 4-1.1 4-1.1 半保留複製模式之驗證'
        },
        {
          href: 'cscl-density-gradient-centrifugation.html',
          title: '分離 DNA 為什麼要用氯化銫，不用蔗糖或食鹽？',
          tag: '4-1.1',
          keywords: '氯化銫 CsCl 密度梯度離心 平衡密度梯度離心 等密度離心 浮力密度 1.7 蔗糖 sucrose NaCl 氯化鈉 沉降 擴散 260nm 紫外光 UV GC含量 衛星DNA 質體 Becker Karp Stryer Brooker Solomon Weaver Wilson Walker Lodish Klug 梅舍生 史塔爾 ｜課本 選修I 4-1.1 4-1.1 半保留複製模式之驗證'
        },
        {
          href: 'dna-5-to-3-polymerization.html',
          title: '為什麼 DNA 的聚合方向只能從 5′ 往 3′？',
          tag: '4-1.2',
          keywords: 'DNA聚合方向 5\'往3\' 3\'往5\' DNA聚合酶 校對 proofreading 外切核酸酶 exonuclease 化學死路 chemical dead end dNTP 焦磷酸 PPi 焦磷酸酶 3\'-OH 親核攻擊 α-磷酸 Mg2+ 領先股 延遲股 岡崎片段 引子 Alberts Becker Cooper Lehninger Cox Campbell ｜課本 選修I 4-1.2 4-1.2 真核細胞的 DNA 複製過程'
        },
        {
          href: 'okazaki-fragments-discovery.html',
          title: '科學家怎麼證明新合成的 DNA 短片段會接成長鏈？',
          tag: '4-1.2',
          keywords: '岡崎片段 Okazaki fragments 岡崎令治 岡崎恒子 半不連續複製 semidiscontinuous 領先股 延遲股 脈衝追蹤 pulse-chase 鹼性蔗糖密度梯度 鹼性CsCl 變性梯度離心 T4噬菌體 DNA連接酶 lig dut1 ung2 RNA引子 Weaver Cox Stryer Freeman Campbell Klug Becker Lehninger ｜課本 選修I 4-1.2 4-1.2 真核細胞的 DNA 複製過程'
        },
        {
          href: 'trna-three-representations.html',
          title: 'tRNA 三種畫法，哪一個才是真實形狀？',
          tag: '4-2.3',
          keywords: 'tRNA 轉送RNA 轉運RNA 三種示意圖 三葉草 苜蓿葉 cloverleaf L形 倒L形 簡化符號 Icon 反密碼子 anticodon 3\' CCA 接受莖 D環 TΨC環 修飾鹼基 假尿苷 二氫尿苷 同軸堆疊 Campbell Solomon Sadava Alberts Becker Karp Weaver Lehninger 高中7版 ｜課本 選修I 4-2.3 4-2.3 轉譯及蛋白質的修飾'
        },
        {
          href: 'prokaryotic-eukaryotic-gene-regulation.html',
          title: '細菌只在轉錄層次調控基因嗎？',
          tag: '4-3',
          keywords: '原核 真核 基因表現調控 細菌 大腸桿菌 轉錄 轉譯 RNA 加工 mRNA 壽命 穩定性 轉譯起始效率 選擇式剪接 Campbell Freeman Alberts ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'structural-and-regulatory-genes.html',
          title: 'lacI 也會轉錄轉譯，為什麼叫調節基因？',
          tag: '4-3',
          keywords: '結構基因 構造基因 調節基因 調控基因 structural gene regulatory gene regulator gene 操縱組 操作子 乳糖 lacI lacZ lacY lacA Campbell Pierce Becker ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'cistron-polycistronic.html',
          title: '「順反子」是指轉錄方向有順有反嗎？',
          tag: '4-3',
          keywords: '｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'lac-operon-first-lactose.html',
          title: '乳糖還沒進來，第一批通透酶從哪裡來？',
          tag: '4-3',
          keywords: '｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'lac-operon-sugar-sensing.html',
          title: '大腸桿菌怎麼知道環境裡有沒有葡萄糖與乳糖？',
          tag: '4-3',
          keywords: '大腸桿菌 乳糖操縱組 lac operon 葡萄糖 乳糖 感測 基礎滲漏轉錄 leaky basal 通透酶 LacY 異乳糖 allolactose PTS 磷酸轉移酶 EIIA 腺苷酸環化酶 cAMP CAP CRP 誘導物排除 inducer exclusion AND邏輯閘 雙相生長 diauxic growth 普通生物學 8套 課本 比較 高中易讀版 Prescott Cox Pierce Weaver Lehninger Freeman Raven Brooker Solomon Campbell Sadava Starr Brock Alberts ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'promoter-tata-box.html',
          title: '啟動子容易解開，是因為沒被甲基化嗎？',
          tag: '4-3',
          keywords: '啟動子 promoter TATA box TATA匣 DNA甲基化 methylation 轉錄因子 RNA聚合酶 高中7版跨版本 Alberts Lodish Weaver Campbell ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'operator-transcription-translation.html',
          title: '操作子會被轉錄、轉譯出抑制蛋白嗎？',
          tag: '4-3',
          keywords: '操作子 operator 操縱組 operon 啟動子 promoter 調節基因 regulatory gene 結構基因 抑制蛋白 repressor lacO lacI trpO 轉錄 轉譯 5\'-UTR 非轉譯區 O1 O2 O3 高中易讀版 Cox Goldberg Becker Weaver Klug Pierce Campbell Alberts Sadava Brock ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'trp-operon-corepressor.html',
          title: '色胺酸是去抑制「抑制蛋白」嗎？',
          tag: '4-3',
          keywords: '色胺酸操縱組 trp operon tryptophan 共同抑制物 輔抑制物 corepressor co-repressor 抑制蛋白 repressor 脫輔抑制物 aporepressor trpR 可抑制型 負調控 鏡像 乳糖操縱組 Campbell Freeman Raven Solomon Alberts Becker Weaver Cox Brooker Prescott 高中易讀版 ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'lactose-intolerance-lac-operon.html',
          title: '乳糖不耐症的乳糖，會打開大腸桿菌的 lac 操縱組嗎？',
          tag: '4-3',
          keywords: '乳糖不耐症 lactose intolerance 大腸桿菌 E. coli lac操縱組 operon cAMP CAP CRP 黏蛋白 mucin 寡醣 oligosaccharide 短鏈脂肪酸 SCFA 膳食纖維 交叉餵食 Vander Lehninger Prescott Guyton Fox Lodish ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'prokaryote-gene-regulation-types.html',
          title: '「誘導」就是正調控、「抑制」就是負調控嗎？',
          tag: '4-3',
          keywords: '原核基因調控 正調控 負調控 持續型 組成型 管家基因 可誘導型 可抑制型 positive negative constitutive inducible repressible 2x2 四象限 負誘導 負抑制 正誘導 正抑制 lac trp ara mal gal luxICDABE SOS CAP cAMP 輔抑制物 corepressor 誘導物 inducer 抑制蛋白 活化蛋白 Brooker Pierce Goldberg Klug Solomon Sadava Campbell Raven Freeman Starr 高中易讀版 ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'operon-deep-questions-cap-fadr-effectors.html',
          title: 'CAP 結合在操作子上嗎？',
          tag: '4-3',
          keywords: 'CAP CRP 結合位 activator-binding site 操作子 operator FadR fabA fabB fabHDG 可抑制型正調控 positive repressible acyl-CoA 誘導物 inducer 受質 IPTG 異乳糖 自誘導物 AHL SOS LexA RecA 輔抑制物 corepressor Fur DtxR Fe2+ MetJ SAM PurR Brock Brooker Pierce Goldberg Campbell Weaver Lehninger 高中7版 翰林 高中易讀版 ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'lac-operon-vs-insulin-exocytosis.html',
          title: '沒吃飯時，身體也像細菌一樣不做胰島素嗎？',
          tag: '4-3',
          keywords: '胰島素 insulin 乳糖操縱組 lac operon 調控型胞吐 regulated exocytosis 持續型胞吐 constitutive exocytosis 分泌囊泡 secretory vesicles 雙相分泌 biphasic 3-5分鐘 15分鐘 血糖 GLUT2 ATP K+通道 Ca2+ 類固醇激素 steroid 皮質醇 跨單元 高中易讀版 Alberts Guyton Vander Campbell Sadava ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'paternal-exercise-sperm-mirna.html',
          title: '爸爸運動，好處能透過精子傳給孩子嗎？',
          tag: '4-3',
          keywords: '｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'why-eukaryotes-lack-operons.html',
          title: '為什麼真核細胞幾乎沒有操縱組？',
          tag: '4-3',
          keywords: '真核細胞 操縱組 operon 演化 古菌 archaea 單順反子 monocistronic 多順反子 polycistronic 5\'端帽 5\' cap 掃描 Shine-Dalgarno 強化子 enhancer 調控元件 回應元件 SRE 皮質醇 組合調控 密碼鎖 細胞記憶 秀麗隱桿線蟲 C. elegans 反式剪接 trans-splicing SL RNA 葉綠體 生化噪音 Igoshin 基因水平轉移 HGT 自私操縱組 遺傳漂變 Lynch 核膜 內含子 高中易讀版 Weaver Alberts Lodish Campbell Sadava Pierce Cox Prescott Stryer Evolution Freeman Becker ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'operon-inference-pierce.html',
          title: '沒有定序技術，科學家怎麼推出乳糖操縱組？',
          tag: '4-3',
          keywords: 'Pierce 操縱組 operon PaJaMo 部分二倍體 partial diploid 局部合子 merozygote 順式 cis 反式 trans lacI lacIs lacO lacOc lacP Jacob Monod Gilbert 平衡透析 足跡 定序 科學史 ｜課本 選修I 4-3 4-3 基因表現的調控'
        },
        {
          href: 'genetic-recombination-2-23-boundary.html',
          title: '只用 2²³ × 2²³ 能解釋基因重組嗎？',
          tag: '4-4.1',
          keywords: '基因重組 遺傳重組 genetic recombination 獨立分配 independent assortment 互換 crossing over 隨機受精 random fertilization 2的23次方 2的46次方 840萬 70兆 染色體間重組 染色體內重組 單一細胞兩種配子 遺傳變異 表現型可塑性 Campbell Brooker Pierce Goldberg Freeman Alberts 高中必修 ｜課本 選修I 4-4.1 4-4.1 基因重組'
        },
        {
          href: 'chromosome-breakage-cri-du-chat.html',
          title: '沒照 X 光，染色體也會斷嗎？',
          tag: '4-4.2',
          keywords: '染色體斷裂 DNA雙股斷裂 DSB 貓叫症 貓哭症 5p缺失 活性含氧物 ROS 游離輻射 複製叉崩潰 端粒 Spo11 RAG 伯基特淋巴瘤 脆弱X 紅綠色盲 缺失 重複 倒位 易位 高中易讀版 Brooker Alberts Pierce Goldberg Solomon Klug ｜課本 選修I 4-4.2 4-4.2 突變'
        },
        {
          href: 'blue-white-screening.html',
          title: '藍白篩選中，為什麼白色菌落才是要的？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'reverse-transcription-poly-dt.html',
          title: '做 cDNA 時，為什麼用 poly-dT 當引子？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'restriction-cut-then-screen.html',
          title: '限制酶怎麼知道目標基因在哪裡？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'dna-library.html',
          title: 'DNA 文庫是一條很長的 DNA 嗎？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'cdna-second-strand-synthesis.html',
          title: 'cDNA 第二股合成時，引子從哪裡來？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'functional-complementation.html',
          title: '怎麼證明找到的基因就是突變缺失的那個？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'yeast-plasmids-2-micron.html',
          title: '酵母菌是真核生物，為什麼也能用質體？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'plasmid-restriction-map.html',
          title: '只看電泳片段大小，怎麼反推出質體上的限制酶切位？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'rflp-gel-paternity.html',
          title: '電泳圖上的條帶，怎麼判讀出基因型？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'restriction-map-single-double.html',
          title: '單酶切和雙酶切，電泳各會出現幾條帶？',
          tag: '4-5.1',
          keywords: '｜課本 選修I 4-5.1 4-5.1 重組 DNA'
        },
        {
          href: 'blotting-southern-northern-western.html',
          title: '南方、北方、西方印漬術各在偵測什麼？',
          tag: '4-5',
          keywords: '｜課本 選修I 4-5 4-5 生物科技：其他技術與應用（4-5.2 基因轉殖／4-5.3 PCR／4-5.4 人類基因體計畫）'
        },
        {
          href: 'sars-cov-2-spike-mutation.html',
          title: '新冠變異株為什麼可用限制酶區分？',
          tag: '4-5',
          keywords: '｜課本 選修I 4-5 4-5 生物科技：其他技術與應用（4-5.2 基因轉殖／4-5.3 PCR／4-5.4 人類基因體計畫）'
        },
        {
          href: 'mrna-expression-methods.html',
          title: '要看 mRNA 的量和位置，該用哪種技術？',
          tag: '4-5',
          keywords: '｜課本 選修I 4-5 4-5 生物科技：其他技術與應用（4-5.2 基因轉殖／4-5.3 PCR／4-5.4 人類基因體計畫）'
        }
      ]
    },
    {
      id: 'b2-ch1',
      icon: '🌱',
      name: '選修 II Ch1 生物的起源與演化',
      shortName: '選II Ch1',
      items: [
        {
          href: 'endosymbiosis.html',
          title: '內共生的宿主是原核還是真核？',
          tag: '1-3',
          keywords: '內共生 endosymbiosis 粒線體 葉綠體 色素體 原核 真核 Asgard 古菌 由外而內 由內而外 初級內共生 次級內共生 褐藻 紅藻 不等鞭毛類 核形體 nucleomorph Campbell Raven Becker Alberts Freeman ｜課本 選修II 1-3 1-3 生命型式的演化歷程（1-3.3 真核細胞的形成）'
        }
      ]
    },
    {
      id: 'b2-ch2',
      icon: '🌱',
      name: '選修 II Ch2 植物體的形態、構造與功能',
      shortName: '選II Ch2',
      items: [
        {
          href: 'sclerenchyma-programmed-cell-death.html',
          title: '厚壁細胞是被加厚的細胞壁「餓死」的嗎？',
          tag: '2-1',
          keywords: '｜課本 選修II 2-1 2-1 植物體的組成層次'
        },
        {
          href: 'carnivorous-plant-traps-homology.html',
          title: '捕蠅草和豬籠草的捕器，是同源還是同功？',
          tag: '2-2',
          keywords: '｜課本 選修II 2-2 2-2 營養器官的形態、構造與功能'
        }
      ]
    },
    {
      id: 'b2-ch3',
      icon: '🌱',
      name: '選修 II Ch3 植物體的物質吸收、合成與運輸',
      shortName: '選II Ch3',
      items: [
        {
          href: 'plant-nitrogen-uptake-ammonium-toxicity.html',
          title: '植物吸收銨離子，為什麼反而會中毒？',
          tag: '3-1',
          keywords: '｜課本 選修II 3-1 3-1 水和礦物質的吸收與運輸'
        },
        {
          href: 'plasmodesmata-callose-symplast-closure.html',
          title: '隔壁細胞死了，原生質絲會自動關閉嗎？',
          tag: '3-1',
          keywords: '｜課本 選修II 3-1 3-1 水和礦物質的吸收與運輸'
        },
        {
          href: 'c4-photosynthesis-kranz.html',
          title: 'C4 植物怎麼把光呼吸壓到幾乎沒有？',
          tag: '3-2',
          keywords: '｜課本 選修II 3-2 3-2 光合作用'
        }
      ]
    },
    {
      id: 'b2-ch4',
      icon: '🌱',
      name: '選修 II Ch4 植物的生殖、生長與發育',
      shortName: '選II Ch4',
      items: [
        {
          href: 'seedless-grapes.html',
          title: '無子葡萄到底有沒有受精？',
          tag: '4-1',
          keywords: '｜課本 選修II 4-1 4-1 植物的生殖'
        },
        {
          href: 'cloning-and-rejuvenation.html',
          title: '扦插苗和桃莉羊會繼承母體的年齡嗎？',
          tag: '4-1',
          keywords: '｜課本 選修II 4-1 4-1 植物的生殖'
        },
        {
          href: 'seed-dormancy-vs-quiescence.html',
          title: '種子不發芽，是休眠還是靜止？',
          tag: '4-2',
          keywords: '｜課本 選修II 4-2 4-2 種子的萌發與幼苗的生長'
        },
        {
          href: 'plant-hormone-timelines-sources.html',
          title: '課本的植物激素時程圖，可信度有多高？',
          tag: '4-3',
          keywords: '植物激素 時程圖 課本圖 4-1 4-10 Stoller 模型 鐘形曲線 番茄 果實發育 著果 單性結果 更年性 呼吸躍變 生長素 IAA 吉貝素 GA 細胞分裂素 CK 乙烯 ABA 離層酸 休眠 萌發 交互對話 cross-talk McAtee Kumar Quinet Gillaspy Srivastava Taiz Hopkins Raven Campbell ｜課本 選修II 4-3 4-3 植物激素'
        },
        {
          href: 'abscission-middle-lamella-vs-cellulose.html',
          title: '落葉時，分解的是中膠層還是纖維素？',
          tag: '4-3',
          keywords: '離層 離層區 abscission zone 分離層 separation layer 保護層 protective layer 中膠層 middle lamella 果膠 pectin 纖維素 cellulose 纖維素酶 cellulase β-1,4-葡聚糖酶 聚半乳糖醛酸酶 polygalacturonase XTH 擴張蛋白 expansin 細胞分離 cell separation 殘留細胞 residuum 脫離細胞 secession 木質素蜂窩架 角質層 木栓質 乙烯 生長素 三民 全華 泰宇 翰林 龍騰 Taiz Raven Campbell Solomon Freeman ｜課本 選修II 4-3 4-3 植物激素'
        },
        {
          href: 'ethylene-photooxidation-triple-response.html',
          title: '乙烯怎麼保護剛破土的幼苗？',
          tag: '4-3',
          keywords: '乙烯 ethylene 光氧化損傷 photooxidative damage 三重反應 triple response 黃化 etiolation 去黃化 de-etiolation 原葉綠素酸酯 protochlorophyllide Pchlide POR EIN3 EIL1 PIF 單線態氧 單態氧 活性含氧物 ROS 過度還原 相伴蛋白 accompanying proteins 伴護蛋白 chaperone 三民 Campbell Brooker Taiz Hopkins Zhong 2009 ｜課本 選修II 4-3 4-3 植物激素'
        },
        {
          href: 'aba-biosynthesis-receptors-h2o2-no.html',
          title: '離層酸只在葉綠體合成嗎？',
          tag: '4-3',
          keywords: '離層酸 ABA abscisic acid 葉綠體 質體 plastid 澱粉體 amyloplast 細胞質液 NCED 黃氧素 xanthoxin 受體 PYR PYL RCAR PP2C SnRK2 OST1 細胞膜受體 GCR2 GTG1 GTG2 CHLH ABAR 過氧化氫 H2O2 一氧化氮 NO 自由基 氣孔關閉 保衛細胞 RBOH 葉片衰老 根冠比 LEA蛋白 三民 Taiz Hopkins Raven ｜課本 選修II 4-3 4-3 植物激素'
        },
        {
          href: 'darwin-coleoptile-vs-plumule.html',
          title: '達爾文向光性實驗用的是「芽鞘」還是「胚芽」？',
          tag: '4-3',
          keywords: '｜課本 選修II 4-3 4-3 植物激素'
        },
        {
          href: 'pfr-threshold-why-pfr-not-pr.html',
          title: '植物判斷開不開花，為什麼看 Pfr 比例，不看 Pr？',
          tag: '4-4.2',
          keywords: '光敏素 phytochrome Pfr Pr Ptotal Ptot 臨界值 threshold 光平衡值 photoequilibrium 光穩態 photostationary 南一 圖3-47 遠紅光 遠紅外光 PIF VLFR 極低光量反應 0.01% Taiz Hopkins Campbell 115花蓮女中 114全國聯招 ｜課本 選修II 4-4.2 4-4.2 植物體對光的反應'
        },
        {
          href: 'pfr-flowering-florigen-gene-expression.html',
          title: '可以說 Pfr 會影響開花素基因的表現嗎？',
          tag: '4-4.2',
          keywords: '光敏素 phytochrome Pfr Pr 開花素 florigen FT蛋白 FLOWERING LOCUS T CONSTANS CO Hd1 Hd3a 外部一致性模型 近日時鐘 隱色素 phyA phyB 韌皮部 伴細胞 莖頂分生組織 FD AP1 SOC1 LFY 基因表現 高中教學口徑 三民 龍騰 翰林 康熹 泰宇 全華 Taiz Hopkins Campbell Freeman Raven 教甄 ｜課本 選修II 4-4.2 4-4.2 植物體對光的反應'
        },
        {
          href: 'plant-photoreceptor-photoperiodism.html',
          title: '沒有眼睛和鼻子，生物怎麼感知環境？',
          tag: '4-4.2',
          keywords: '光敏素 phytochrome Pr Pfr 呈色基團 順反異構化 隱色素 cryptochrome 隱花色素 促向光蛋白 phototropin 向光素 光週期 photoperiodism 臨界夜長 暗期中斷 暗回復 近日時鐘 生物時鐘 circadian 外部一致性模型 CONSTANS CO FT 開花素 florigen 種子萌發 去黃化 遮蔭迴避 避蔭反應 芽休眠 落葉 塊莖 大腸桿菌 乳糖 高中易讀版 Taiz Campbell Hopkins Sadava Pierce ｜課本 選修II 4-4.2 4-4.2 植物體對光的反應'
        },
        {
          href: 'pfr-dark-degradation-reversion.html',
          title: '黑暗中的 Pfr 會被分解，還是變回 Pr？',
          tag: '4-4.2',
          keywords: '光敏素 phytochrome Pfr Pr 黑暗 分解 酵素分解 enzymatic destruction 暗回復 熱回復 dark reversion thermal reversion 泛素 ubiquitin 蛋白酶體 26S proteasome phyA phyB Type I Type II 真雙子葉 泰宇 龍騰 三民 全華 翰林 康熹 南一 Campbell 12e 13e Raven Taiz Hopkins Sadava 教甄 ｜課本 選修II 4-4.2 4-4.2 植物體對光的反應'
        },
        {
          href: 'vernalization-physiological-significance.html',
          title: '為什麼有些植物要熬過冬天才開花？',
          tag: '4-4.3',
          keywords: '春化作用 vernalization 生理意義 生態演化 霜害 蓮座 rosette 春秋含糊 光週期 去春化 devernalization 層積處理 stratification 勝任能力 competence 莖頂分生組織 乾種子 冬小麥 二年生 FLC FRI VIN3 COLDAIR PRC2 H3K27 VRN1 VRN2 吉貝素 GA Taiz Hopkins Raven Campbell Brooker Sadava 115台中一中 115鳳山高中 114全國聯招 ｜課本 選修II 4-4.3 4-4.3 植物對溫度的反應'
        },
        {
          href: 'plant-defense-systemic-responses.html',
          title: '一片葉子被咬，整株植物怎麼收到警報？',
          tag: '4-4.6',
          keywords: '植物防禦 系統性防禦 後天性系統抗性 SAR 系統性獲得抗性 ISR 誘導系統性抗性 過敏反應 HR 系統素 systemin 茉莉酸 JA JA-Ile JAZ SCF COI1 水楊酸 SA 水楊酸甲酯 MeSA NHP N-羥基哌可酸 NPR1 PR蛋白 植物防禦素 phytoalexins 蛋白酶抑制劑 PTI ETI PAMP PRR R基因 NLR 抗病體 電訊號 GLR 麩胺酸受體 Ca2+波 ROS波 揮發性有機化合物 HIPV GLV 致敏 priming 擬寄生蜂 siRNA RNAi 韌皮部 木質部 尼古丁 近日節律 Taiz Hopkins Campbell Raven Sadava Freeman Brooker 教甄 ｜課本 選修II 4-4.6 4-4.6 植物的防禦'
        }
      ]
    },
    {
      id: 'b3-ch2',
      icon: '🫀',
      name: '選修 III Ch2 循環與消化',
      shortName: '選III Ch2',
      items: [
        {
          href: 'atrioventricular-valve-leaflets.html',
          title: '房室瓣為什麼左邊兩片、右邊三片？',
          tag: '2-1',
          keywords: '｜課本 選修III 2-1 2-1 循環系統'
        },
        {
          href: 'severe-bradycardia-cardiac-conduction.html',
          title: '心跳一分鐘只跳 30 幾下，可能是什麼病？',
          tag: '2-1',
          keywords: '｜課本 選修III 2-1 2-1 循環系統'
        },
        {
          href: 'exercise-fueling-blood-flow-osmolarity.html',
          title: '熱天比賽，為什麼補糖要少量多次？',
          tag: '2-2',
          keywords: '｜課本 選修III 2-2 2-2 消化系統'
        }
      ]
    },
    {
      id: 'b3-ch3',
      icon: '🫀',
      name: '選修 III Ch3 呼吸與排泄',
      shortName: '選III Ch3',
      items: [
        {
          href: 'nasal-mucosa-cilia.html',
          title: '鼻腔的纖毛會擺動嗎？往哪個方向掃？',
          tag: '3-1',
          keywords: '鼻腔 鼻腔黏膜 纖毛 纖毛擺動 咽部 咽喉 呼吸上皮 假複層纖毛柱狀上皮 偽複層 杯狀細胞 黏液纖毛運送系統 mucociliary escalator 鼻前庭 鼻毛 嗅區 嗅覺上皮 不動纖毛 nonmotile cilia 抽菸 冷空氣 Guyton Junqueira Hole Prescott Becker Sadava Tortora ｜課本 選修III 3-1 3-1 呼吸系統'
        },
        {
          href: 'freediving-physiology.html',
          title: '憋氣的極限是缺氧，還是二氧化碳？',
          tag: '3-1',
          keywords: '｜課本 選修III 3-1 3-1 呼吸系統'
        }
      ]
    },
    {
      id: 'b3-ch4',
      icon: '🫀',
      name: '選修 III Ch4 神經、內分泌與免疫',
      shortName: '選III Ch4',
      items: [
        {
          href: 'sensory-receptors-hearing.html',
          title: '聲音的振動，是在耳朵哪裡變成神經訊號？',
          tag: '4-1',
          keywords: '｜課本 選修III 4-1 4-1 神經系統'
        },
        {
          href: 'membrane-potential-signaling.html',
          title: '刺激越強，動作電位會越大嗎？',
          tag: '4-1',
          keywords: '｜課本 選修III 4-1 4-1 神經系統'
        },
        {
          href: 'optogenetics-channelrhodopsin.html',
          title: '光遺傳學怎麼用光控制神經元放電？',
          tag: '4-1',
          keywords: '｜課本 選修III 4-1 4-1 神經系統'
        },
        {
          href: 'ace-ace2-receptor.html',
          title: 'ACE2 和 ACE 只差一個字，作用卻相反嗎？',
          tag: '4-2',
          keywords: '｜課本 選修III 4-2 4-2 內分泌系統'
        },
        {
          href: 'abo-transfusion-self-tolerance.html',
          title: '輸血只能輸紅血球？A 型人為何天生就有抗 B？',
          tag: '4-3',
          keywords: 'ABO 血型 複等位基因 共顯性 等顯性 輸血 全血 濃縮紅血球 成分輸血 血漿 稀釋效應 自體耐受性 中樞耐受 周邊耐受 受體編輯 選殖刪除 無反應狀態 天然抗體 IgM 腸道菌 交叉反應 Rh血型 抗D抗體 醣萼 glycocalyx 帶3蛋白質 血型糖蛋白 分子擬態 軍備競賽 霍亂 瘧疾 平衡多型性 Guyton Hole Fox Vander Tortora Basic Immunology Campbell Stryer Alberts Junqueira Becker ｜課本 選修III 4-3 4-3 免疫'
        },
        {
          href: 'immune-cell-endocytosis.html',
          title: '巨噬細胞吞細菌，算是受體媒介胞吞嗎？',
          tag: '4-3',
          keywords: '｜課本 選修III 4-3 4-3 免疫'
        },
        {
          href: 'td-ti-antigens.html',
          title: '幼兒的多醣疫苗為什麼要接一段蛋白質？',
          tag: '4-3',
          keywords: '｜課本 選修III 4-3 4-3 免疫'
        },
        {
          href: 'exercise-during-cold-and-fever.html',
          title: '感冒時運動會怎麼樣？有發燒和沒發燒差在哪？',
          tag: '4-3',
          keywords: '｜課本 選修III 4-3 4-3 免疫'
        },
        {
          href: 'viral-rapid-tests.html',
          title: '快篩滴幾滴、15 分鐘，憑什麼出現兩條線？',
          tag: '4-3',
          keywords: '病毒快篩 快篩試劑 抗原快篩 抗體快篩 核酸快篩 側向流動分析 免疫層析術 LFA 膠體金 乳膠微珠 雙抗體夾心 測試線 控制線 毛細作用 IgM IgG 血清學 RT-qPCR 等溫擴增 LAMP RT-LAMP NASBA CRISPR Cas13a SHERLOCK 附帶切割 SARS-CoV-2 COVID-19 流感 RSV 登革熱 Wilson Walker Prescott Brock Jones Brooker Pierce ｜課本 選修III 4-3 4-3 免疫'
        }
      ]
    },
    {
      id: 'b3-ch5',
      icon: '🫀',
      name: '選修 III Ch5 生殖與胚胎發育',
      shortName: '選III Ch5',
      items: [
        {
          href: 'spermatogonia-hole.html',
          title: '精原細胞在胚胎期就停在減數分裂了嗎？',
          tag: '5-1',
          keywords: '精原細胞 spermatogonia 生精作用 精子生成 spermatogenesis spermiogenesis A型 B型 細精管 曲細精管 支持細胞 賽托立 Sertoli 萊氏細胞 萊迪氏 Leydig 血睪屏障 血睪障壁 ABP 抑制素 inhibin 細胞質橋 Stra8 Cyp26b1 Campbell Hole Junqueira Gilbert Vander Fox Guyton Sherwood Sadava ｜課本 選修III 5-1 5-1 生殖系統與配子形成'
        }
      ]
    },
    {
      id: 'b4-ch1',
      icon: '🦠',
      name: '選修 IV Ch1 生物的演化',
      shortName: '選IV Ch1',
      items: [
        {
          href: 'abo-dominance-vs-frequency.html',
          title: 'O 型是隱性，為什麼反而最多人？',
          tag: '1-2',
          keywords: 'ABO 血型 O 型 顯性 隱性 等位基因頻率 哈溫定律 Hardy-Weinberg 創始者效應 founder effect 瘧疾 霍亂 天擇 多指 族群遺傳 Hickman Campbell Freeman Brooker Tortora Starr ｜課本 選修IV 1-2 1-2 族群遺傳'
        }
      ]
    }
  ];

  window.BIO_WIKI_CATEGORIES = BIO_WIKI_CATEGORIES;

  function getCurrentFile() {
    var path = window.location.pathname || '';
    var file = path.substring(path.lastIndexOf('/') + 1);
    return file || 'index.html';
  }

  function injectStyles() {
    if (document.getElementById('ro-site-nav-style')) return;
    var css = [
      '#roSiteDrawer .ro-drawer-panel { padding: 0; display: flex; flex-direction: column; max-height: 84vh; overflow: hidden; }',
      '.ro-nav-sticky { padding: 16px 16px 12px; border-bottom: 1px solid var(--border-color); background: var(--bg-pillbar); flex-shrink: 0; }',
      '.ro-nav-sticky .ro-drawer-head { margin-bottom: 10px; padding-bottom: 8px; }',
      '.ro-nav-count-badge { font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--primary-light); color: var(--primary); border: 1px solid var(--primary-border); margin-left: 6px; vertical-align: middle; }',
      '.ro-nav-search-wrap { position: relative; margin-bottom: 10px; }',
      '.ro-nav-search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); font-size: 14px; color: var(--text-muted); pointer-events: none; }',
      '.ro-nav-search { width: 100%; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-strong); border-radius: 12px; padding: 9px 34px 9px 34px; font-size: 15px; font-family: inherit; outline: none; }',
      '.ro-nav-search:focus { border-color: var(--primary); }',
      '.ro-nav-clear { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: transparent; border: none; color: var(--text-muted); font-size: 15px; cursor: pointer; padding: 4px 6px; display: none; }',
      '.ro-nav-clear.visible { display: inline-block; }',
      '.ro-nav-pills { display: flex; flex-wrap: nowrap; overflow-x: auto; gap: 6px; padding-bottom: 2px; scrollbar-width: none; -webkit-overflow-scrolling: touch; }',
      '.ro-nav-pills::-webkit-scrollbar { display: none; }',
      '.ro-nav-pill { appearance: none; flex-shrink: 0; background: var(--bg-card); color: var(--text-secondary); border: 1px solid var(--border-color); border-radius: 999px; padding: 5px 11px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.15s ease; white-space: nowrap; }',
      '.ro-nav-pill.active { background: var(--primary); color: #181614; border-color: var(--primary); font-weight: 800; }',
      'html[data-theme="light"] .ro-nav-pill.active { color: #ffffff; }',
      '.ro-nav-body { padding: 12px 16px 24px; overflow-y: auto; flex: 1; min-height: 0; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 10px; }',
      '.ro-nav-home-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
      '.ro-nav-home { flex: 1; display: block; text-decoration: none !important; color: var(--text-body) !important; padding: 10px 14px; border-radius: 12px; background: var(--bg-card); border: 1px solid var(--border-color); font-size: 15px; font-weight: 700; }',
      '.ro-nav-home.active { color: #181614 !important; background: var(--accent); border-color: var(--accent); font-weight: 800; }',
      'html[data-theme="light"] .ro-nav-home.active { background: #f6c84c; border-color: #e0b034; color: #2f2820 !important; }',
      '.ro-nav-expand-btn { appearance: none; background: var(--bg-card); color: var(--text-muted); border: 1px solid var(--border-color); border-radius: 12px; padding: 10px 11px; font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; font-family: inherit; }',
      '.ro-nav-expand-btn:hover { color: var(--text-primary); border-color: var(--border-strong); }',
      '.ro-nav-group { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 14px; overflow: hidden; flex-shrink: 0; }',
      '.ro-nav-group-head { width: 100%; appearance: none; background: transparent; border: none; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; font-family: inherit; text-align: left; }',
      '.ro-nav-group-left { display: flex; align-items: center; gap: 8px; min-width: 0; }',
      '.ro-nav-group-title { font-size: 15px; font-weight: 800; color: var(--text-primary); }',
      '.ro-nav-group-count { font-size: 12px; font-weight: 700; color: var(--text-muted); background: var(--bg-tag); padding: 1px 7px; border-radius: 999px; }',
      '.ro-nav-chevron { font-size: 13px; color: var(--text-muted); transition: transform 0.18s ease; flex-shrink: 0; }',
      '.ro-nav-group.open .ro-nav-chevron { transform: rotate(90deg); color: var(--accent); }',
      '.ro-nav-group-items { display: none; padding: 0 10px 10px; flex-direction: column; gap: 6px; border-top: 1px dashed var(--border-color); padding-top: 8px; }',
      '.ro-nav-group.open .ro-nav-group-items { display: flex; }',
      '.ro-nav-item { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-shrink: 0; text-decoration: none !important; color: var(--text-body) !important; padding: 10px 12px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); font-size: 15px; font-weight: 600; line-height: 1.48; transition: border-color 0.15s ease; }',
      '.ro-nav-item:hover { border-color: var(--primary-border); }',
      '.ro-nav-item.active { color: #181614 !important; background: var(--accent); border-color: var(--accent); font-weight: 800; }',
      'html[data-theme="light"] .ro-nav-item.active { background: #f6c84c; border-color: #e0b034; color: #2f2820 !important; }',
      '.ro-nav-item-text { flex: 1; min-width: 0; }',
      '.ro-nav-item-tag { flex-shrink: 0; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: var(--bg-tag); color: var(--text-muted); border: 1px solid var(--border-color); margin-top: 2px; }',
      '.ro-nav-item.active .ro-nav-item-tag { background: rgba(24, 22, 20, 0.14); color: #181614; border-color: transparent; }',
      '.ro-nav-flat-list { display: flex; flex-direction: column; gap: 7px; flex-shrink: 0; }',
      '.ro-nav-flat-item { background: var(--bg-card); }',
      '.ro-nav-empty { text-align: center; padding: 26px 12px; color: var(--text-muted); font-size: 14.5px; }'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'ro-site-nav-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function buildDrawer() {
    var backdrop = document.getElementById('roSiteDrawer');
    if (!backdrop) return;
    injectStyles();

    var currentFile = getCurrentFile();
    var allItems = [];
    BIO_WIKI_CATEGORIES.forEach(function (cat) {
      cat.items.forEach(function (item) {
        allItems.push({
          href: item.href,
          title: item.title,
          tag: item.tag,
          series: item.series || '',
          keywords: (item.keywords || '').toLowerCase(),
          catId: cat.id,
          catIcon: cat.icon,
          catName: cat.shortName
        });
      });
    });

    var totalCount = allItems.length;
    var activeFilter = 'all';
    var searchQuery = '';
    var expandedGroups = {};

    // 預設展開目前所在頁面的分類；首頁預設展開第一個分類
    var currentCatId = null;
    allItems.forEach(function (it) {
      if (it.href === currentFile) currentCatId = it.catId;
    });
    if (currentCatId) {
      expandedGroups[currentCatId] = true;
    } else {
      expandedGroups[BIO_WIKI_CATEGORIES[0].id] = true;
    }

    var panel = backdrop.querySelector('.ro-drawer-panel');
    if (!panel) return;

    var pillsHtml = [
      '<button class="ro-nav-pill active" type="button" data-filter="all">全部 (' + totalCount + ')</button>'
    ];
    BIO_WIKI_CATEGORIES.forEach(function (cat) {
      pillsHtml.push(
        '<button class="ro-nav-pill" type="button" data-filter="cat:' + cat.id + '">' +
        cat.icon + ' ' + cat.shortName + ' (' + cat.items.length + ')</button>'
      );
    });

    panel.innerHTML =
      '<div class="ro-nav-sticky">' +
        '<div class="ro-drawer-head">' +
          '<div class="ro-drawer-title">📚 Bio-Wiki 全站專題<span class="ro-nav-count-badge">' + totalCount + ' 篇</span></div>' +
          '<button class="ro-drawer-close" type="button" aria-label="關閉選單" onclick="roCloseDrawer(\'roSiteDrawer\')">✕</button>' +
        '</div>' +
        '<div class="ro-nav-search-wrap">' +
          '<span class="ro-nav-search-icon">🔍</span>' +
          '<input class="ro-nav-search" id="roNavSearch" type="search" placeholder="搜尋問題、關鍵字或課本（例：操縱組、XY、胰島素…）" autocomplete="off">' +
          '<button class="ro-nav-clear" id="roNavClear" type="button" aria-label="清除搜尋">✕</button>' +
        '</div>' +
        '<div class="ro-nav-pills" id="roNavPills">' + pillsHtml.join('') + '</div>' +
      '</div>' +
      '<div class="ro-nav-body" id="roNavBody"></div>';

    var searchInput = document.getElementById('roNavSearch');
    var clearBtn = document.getElementById('roNavClear');
    var pillsWrap = document.getElementById('roNavPills');
    var bodyWrap = document.getElementById('roNavBody');

    function allGroupsOpen() {
      return BIO_WIKI_CATEGORIES.every(function (c) { return !!expandedGroups[c.id]; });
    }

    function escapeHtml(str) {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function render() {
      var q = searchQuery.trim().toLowerCase();
      var isAccordionMode = (activeFilter === 'all' && !q);

      var homeActive = (currentFile === 'index.html' || currentFile === '') ? ' active' : '';
      var html = '<div class="ro-nav-home-row">' +
        '<a class="ro-nav-home' + homeActive + '" href="index.html">🏠 首頁：課本章節總覽</a>' +
        (isAccordionMode
          ? '<button class="ro-nav-expand-btn" id="roNavExpandAll" type="button">' + (allGroupsOpen() ? '全部收合' : '展開全部') + '</button>'
          : '') +
      '</div>';

      if (isAccordionMode) {
        BIO_WIKI_CATEGORIES.forEach(function (cat) {
          var isOpen = !!expandedGroups[cat.id];
          html += '<div class="ro-nav-group' + (isOpen ? ' open' : '') + '" data-cat-group="' + cat.id + '">' +
            '<button class="ro-nav-group-head" type="button" data-toggle-cat="' + cat.id + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
              '<span class="ro-nav-group-left">' +
                '<span>' + cat.icon + '</span>' +
                '<span class="ro-nav-group-title">' + escapeHtml(cat.name) + '</span>' +
                '<span class="ro-nav-group-count">' + cat.items.length + ' 篇</span>' +
              '</span>' +
              '<span class="ro-nav-chevron">▸</span>' +
            '</button>' +
            '<div class="ro-nav-group-items">';

          cat.items.forEach(function (item) {
            var act = item.href === currentFile ? ' active' : '';
            html += '<a class="ro-nav-item' + act + '" href="' + item.href + '">' +
              '<span class="ro-nav-item-text">' + escapeHtml(item.title) + '</span>' +
              (item.tag ? '<span class="ro-nav-item-tag">' + escapeHtml(item.tag) + '</span>' : '') +
            '</a>';
          });

          html += '</div></div>';
        });
      } else {
        var matched = allItems.filter(function (it) {
          var filterOk = true;
          if (activeFilter.indexOf('cat:') === 0) {
            filterOk = (it.catId === activeFilter.slice(4));
          } else if (activeFilter.indexOf('series:') === 0) {
            filterOk = (it.series === activeFilter.slice(7));
          }
          if (!filterOk) return false;
          if (!q) return true;
          var hay = (it.title + ' ' + it.tag + ' ' + it.catName + ' ' + it.keywords).toLowerCase();
          return hay.indexOf(q) !== -1;
        });

        if (!matched.length) {
          html += '<div class="ro-nav-empty">找不到符合「' + escapeHtml(searchQuery.trim()) + '」的專題，試試換個關鍵字或點選上方「全部」。</div>';
        } else {
          html += '<div class="ro-nav-flat-list">';
          matched.forEach(function (it) {
            var act = it.href === currentFile ? ' active' : '';
            var badgeLabel = (activeFilter === 'all' || q) ? (it.catIcon + ' ' + (it.tag || it.catName)) : (it.tag || it.catName);
            html += '<a class="ro-nav-item ro-nav-flat-item' + act + '" href="' + it.href + '">' +
              '<span class="ro-nav-item-text">' + escapeHtml(it.title) + '</span>' +
              '<span class="ro-nav-item-tag">' + escapeHtml(badgeLabel) + '</span>' +
            '</a>';
          });
          html += '</div>';
        }
      }

      bodyWrap.innerHTML = html;

      var expandBtn = document.getElementById('roNavExpandAll');
      if (expandBtn) {
        expandBtn.addEventListener('click', function () {
          var shouldOpen = !allGroupsOpen();
          BIO_WIKI_CATEGORIES.forEach(function (c) { expandedGroups[c.id] = shouldOpen; });
          render();
        });
      }

      bodyWrap.querySelectorAll('[data-toggle-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cid = btn.getAttribute('data-toggle-cat');
          expandedGroups[cid] = !expandedGroups[cid];
          render();
        });
      });
    }

    pillsWrap.addEventListener('click', function (e) {
      var pill = e.target.closest('.ro-nav-pill');
      if (!pill) return;
      activeFilter = pill.getAttribute('data-filter') || 'all';
      pillsWrap.querySelectorAll('.ro-nav-pill').forEach(function (p) {
        p.classList.toggle('active', p === pill);
      });
      render();
    });

    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value || '';
      clearBtn.classList.toggle('visible', searchQuery.length > 0);
      render();
    });

    clearBtn.addEventListener('click', function () {
      searchInput.value = '';
      searchQuery = '';
      clearBtn.classList.remove('visible');
      render();
      searchInput.focus();
    });

    // ESC 關閉抽屜
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        backdrop.classList.remove('open');
      }
    });

    // 開啟抽屜時自動捲動至目前所在專題
    var origOpen = window.roOpenDrawer;
    window.roOpenDrawer = function (id) {
      if (typeof origOpen === 'function') origOpen(id);
      if (id === 'roSiteDrawer') {
        setTimeout(function () {
          var activeEl = bodyWrap.querySelector('.ro-nav-item.active');
          if (activeEl && activeEl.scrollIntoView) {
            activeEl.scrollIntoView({ block: 'nearest' });
          }
        }, 40);
      }
    };

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildDrawer);
  } else {
    buildDrawer();
  }
})();

/* Bio-Wiki 列印／存成 PDF
 * 每篇文章頂部列自動加上「列印／PDF」按鈕；按 Cmd+P 也會套用同一套 A4 版面。
 * 版面跟著目前畫面的選擇走：圖片語言（繁中／英文）、是否隱藏英文原文、摺疊區塊有沒有展開（收合的不印）。
 */
(function () {
  var PRINT_CSS = `
.bw-print-src { display: none; }
.bw-print-btn[disabled] { opacity: .6; cursor: progress; }
@media (max-width: 520px) {
  .ro-top-actions { gap: 6px; }
  .bw-print-btn .bw-print-label, .ro-brand-en { display: none; }
  #roThemeBtn { width: 36px; padding: 6px 0 6px 9px; overflow: hidden; justify-content: flex-start; word-spacing: 24px; }
}
@page {
  size: A4;
  margin: 16mm 16mm 18mm;
  @bottom-left { content: "Bio-Wiki｜400X 的日常切片"; font: 8pt "Noto Sans TC", "PingFang TC", sans-serif; color: #777; }
  @bottom-right { content: counter(page) " / " counter(pages); font: 8pt "Noto Sans TC", "PingFang TC", sans-serif; color: #777; }
}
@media print {
  html:root:root {
    color-scheme: light;
    --bg-primary: #fff; --bg-pillbar: #f1f1ee; --bg-card: #fff; --bg-quote: #f7f7f4; --bg-tag: #f1f1ee;
    --text-primary: #111; --text-body: #1c1c1c; --text-secondary: #333; --text-muted: #555;
    --primary: #11668a; --primary-light: #eef6fa; --primary-border: #a9cddd;
    --accent: #8a4b05; --accent-light: #fdf4e0; --warn: #b01c1c; --warn-bg: #fdf3f3;
    --border-color: #d4d4cf; --border-strong: #b5b5ae; --shadow: none;
  }
  html, body { background: #fff !important; }
  body { padding: 0 !important; font-size: 11pt !important; line-height: 1.65 !important;
    -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ro-header-wrap, .ro-drawer-backdrop, .ro-lightbox, .ro-bottom-toc, .ro-up-btn, .bw-viewer,
  .bw-chapter-nav, .bw-languages, .fig-lang-bar, .fig-toggle-bar, .zoom-hint, .toggle-en-btn,
  .pdf-download-bar, .xref-bar, .sec-xref-pill, main button { display: none !important; }

  main.container, body > .container { max-width: none !important; width: auto !important; margin: 0 !important; padding: 0 !important; }
  .hero { margin-bottom: 14pt !important; padding: 0 0 10pt !important; }
  section { margin-bottom: 14pt !important; }
  h1 { font-size: 20pt !important; line-height: 1.35 !important; margin: 2pt 0 8pt !important; }
  h2 { font-size: 15pt !important; margin: 16pt 0 8pt !important; padding-bottom: 4pt !important; }
  h3 { font-size: 12.5pt !important; margin: 12pt 0 6pt !important; }
  h4 { font-size: 11.5pt !important; margin: 10pt 0 4pt !important; }
  p, li, .quote-tw { font-size: 11pt !important; line-height: 1.65 !important; }
  main { overflow-wrap: anywhere; }
  main details:not([open]), main summary { display: none !important; }
  p { margin-bottom: 7pt !important; }
  ul, ol { margin-bottom: 9pt !important; }
  li { margin-bottom: 4pt !important; }
  .tldr-label, .callout-title, .source-book, .timeline-step-title { font-size: 11.5pt !important; margin-bottom: 5pt !important; }
  .meta-pill, .meta-pill-muted, .badge, .hero-eyebrow, .source-loc, .quote-label { font-size: 9pt !important; }
  .quote-en { font-size: 10pt !important; line-height: 1.5 !important; padding: 6pt 9pt !important; margin: 5pt 0 6pt !important; }
  .quote-block { margin-bottom: 9pt !important; padding-bottom: 9pt !important; }
  .figure-title { font-size: 10.5pt !important; }
  .figure-caption, .figure-guide, .figure-guide * { font-size: 10pt !important; line-height: 1.5 !important; }
  .figure-caption-en { font-size: 9pt !important; line-height: 1.45 !important; }
  main a { color: inherit !important; text-decoration: none !important; }

  .tldr-card, .source-card, .callout, .callout-warn { padding: 9pt 12pt !important; margin: 9pt 0 !important;
    border-radius: 6pt !important; box-shadow: none !important;
    -webkit-box-decoration-break: clone; box-decoration-break: clone; }

  /* 手機版會把表格拆成卡片；列印一律還原成表格 */
  main table { display: table !important; width: 100% !important; margin: 8pt 0 12pt !important; font-size: 9.5pt !important; line-height: 1.5 !important; }
  main thead { display: table-header-group !important; }
  main tbody { display: table-row-group !important; }
  main tr { display: table-row !important; background: none !important; }
  main th, main td { display: table-cell !important; width: auto !important; padding: 4pt 6pt !important;
    border: .6pt solid var(--border-strong) !important; font-size: 9.5pt !important; line-height: 1.5 !important;
    overflow-wrap: break-word; }
  main td *, main th * { font-size: inherit !important; }
  main td:first-child { color: var(--text-primary) !important; }
  main td::before { content: none !important; display: none !important; }
  .table-wrap { overflow: visible !important; }

  .figure-card { margin: 10pt 0 !important; border-radius: 6pt !important; overflow: visible !important; }
  .figure-img-wrap { padding: 6pt !important; background: #fff !important; }
  .figure-body { padding: 4pt 10pt 8pt !important; }
  .figure-grid { display: block !important; }
  main img { width: auto !important; max-width: 100% !important; max-height: 74mm !important; padding: 0 !important; border-radius: 0 !important; }
  main img.bw-print-tall { max-height: 105mm !important; }
  /* 直式圖：左圖右文，節省版面 */
  .bw-print-side { display: flex !important; align-items: flex-start; }
  .bw-print-side > .figure-img-wrap { flex: 0 0 54%; width: 54%; }
  .bw-print-side > .figure-body { flex: 1 1 0; min-width: 0; padding: 8pt 10pt 8pt 4pt !important; }
  .figure-body > * { margin-top: 0 !important; margin-bottom: 4pt !important; }
  main code { overflow-wrap: anywhere; white-space: normal !important; }
  pre, pre code { white-space: pre-wrap !important; overflow: visible !important; font-size: 9pt !important; }

  /* 分頁：圖與表格列不切開、標題不落單 */
  h1, h2, h3, h4, .tldr-label, .callout-title, .source-header, .quote-label, .figure-title,
  .timeline-step-title { break-after: avoid; page-break-after: avoid; }
  .figure-card, .source-header, .quote-label, main tr, main img, .timeline-step, .mini-card, .quote-en { break-inside: avoid; page-break-inside: avoid; }
  p, li { orphans: 3; widows: 3; }

  .timeline-step-title span, .layer-badge, .step-num { color: #fff !important; }
  main footer, body > footer { margin-top: 10pt !important; padding-top: 6pt !important; break-before: avoid; }
  main footer, main footer *, body > footer, body > footer * { font-size: 8.5pt !important; line-height: 1.45 !important; }
  .bw-print-src { display: block; margin-top: 8pt; break-before: avoid; padding-top: 6pt; border-top: .6pt solid #b5b5ae;
    font-size: 8.5pt !important; line-height: 1.5 !important; color: #555; overflow-wrap: anywhere; }
}`;

  function init() {
    var actions = document.querySelector('.ro-top-actions');
    var main = document.querySelector('main') || document.querySelector('.container');
    var file = window.location.pathname.split('/').pop();
    if (!actions || !main || !file || file === 'index.html') return; // 首頁是目錄，不放按鈕

    var style = document.createElement('style');
    style.id = 'bw-print-style';
    style.textContent = PRINT_CSS;
    document.head.appendChild(style);

    var src = document.createElement('div');
    src.className = 'bw-print-src';
    main.appendChild(src);

    var theme = null, printing = false;
    window.addEventListener('beforeprint', function () {
      if (printing) return;
      printing = true;
      // 深色模式的淺色字印在白紙上會看不清楚，列印時暫時換成亮色配色
      theme = document.documentElement.getAttribute('data-theme');
      document.documentElement.setAttribute('data-theme', 'light');
      main.querySelectorAll('img').forEach(function (img) {
        var tall = img.naturalHeight > img.naturalWidth * 0.85;
        img.classList.toggle('bw-print-tall', tall);
        var wrap = img.closest('.figure-img-wrap');
        var card = wrap && wrap.parentElement;
        if (!card || !card.classList.contains('figure-card')) return;
        var simple = card.querySelectorAll('.figure-img-wrap').length === 1 &&
          wrap.querySelectorAll('img').length === 1 &&
          wrap.nextElementSibling && wrap.nextElementSibling === card.lastElementChild &&
          wrap.nextElementSibling.classList.contains('figure-body');
        // 圖說太長時不並排，免得右欄比圖還高（英數字約占半個中文字寬）
        var text = simple ? wrap.nextElementSibling.textContent.replace(/\s+/g, ' ') : '';
        var width = text.length - (text.match(/[\x00-\x7f]/g) || []).length / 2;
        card.classList.toggle('bw-print-side', tall && !!simple && width < 480);
      });
      var d = new Date();
      src.textContent = '本文網址：' + window.location.href.split(/[?#]/)[0] +
        '　列印日期：' + d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate();
    });
    window.addEventListener('afterprint', function () {
      printing = false;
      if (theme === null) document.documentElement.removeAttribute('data-theme');
      else document.documentElement.setAttribute('data-theme', theme);
    });

    // 圖片全部載入後才開啟列印視窗，避免 PDF 出現空白圖；最多等 10 秒
    function imagesReady() {
      var waits = Array.from(main.querySelectorAll('img')).map(function (img) {
        img.loading = 'eager';
        if (img.complete) return null;
        return new Promise(function (done) {
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      });
      return Promise.race([
        Promise.all(waits),
        new Promise(function (done) { setTimeout(done, 10000); })
      ]);
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ro-theme-btn bw-print-btn';
    btn.title = '排版成 A4，可列印或存成 PDF';
    btn.setAttribute('aria-label', '列印或存成 PDF');
    btn.innerHTML = '🖨️<span class="bw-print-label"> 列印／PDF</span>';
    btn.addEventListener('click', function () {
      btn.disabled = true;
      imagesReady().then(function () {
        btn.disabled = false;
        window.print();
      });
    });
    actions.insertBefore(btn, actions.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
