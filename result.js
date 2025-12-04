// MBTI Type Definitions with detailed career information
const mbtiTypes = {
  ISTJ: {
    title: '実務家',
    subtitle: 'The Inspector',
    description: '信頼性が高く、責任感が強い。詳細に注意を払い、計画的に物事を進めることを好みます。組織の中で安定した成果を出し続けるプロフェッショナルです。',
    strengths: ['組織力が高い', '信頼できる', '事実に基づいた判断', '責任感が強い', '忍耐強い', '実践的'],
    workStyle: ['計画的に進める', 'ルールを重視', '詳細に注意を払う', '一貫性を保つ', '効率を追求'],
    careers: [
      {
        role: 'プロジェクトマネージャー',
        reason: '計画性と組織力を活かし、プロジェクトを確実に完遂できます。リスク管理と進捗管理が得意で、チームを安定的に導けます。'
      },
      {
        role: '品質管理・監査',
        reason: '細部への注意力と正確性を重視する姿勢が、品質基準の維持に最適です。ルールや手順を厳格に守り、問題を早期発見できます。'
      },
      {
        role: '会計士・税理士',
        reason: '数字への正確性と法規制の遵守が求められる分野で力を発揮。体系的なアプローチで複雑な財務処理を確実に行えます。'
      },
      {
        role: 'システム管理者',
        reason: '安定性と信頼性を重視するIT運用に向いています。トラブル対応も冷静かつ論理的に処理できます。'
      },
      {
        role: '公務員・行政職',
        reason: '規則に基づいた業務遂行と公平性の維持が得意。長期的なキャリアパスで安定した成果を出せます。'
      }
    ],
    salaryRange: '500万円 - 900万円',
    color: '#4f46e5'
  },
  ISFJ: {
    title: '擁護者',
    subtitle: 'The Protector',
    description: '献身的で思いやりがあり、他者をサポートすることに喜びを感じます。細部に気を配り、調和を大切にする温かい存在です。',
    strengths: ['サポート力が高い', '思いやりがある', '責任感が強い', '忍耐強い', '細部への注意', '協調性'],
    workStyle: ['チームの調和を重視', '丁寧な仕事', '他者のニーズに敏感', '安定を好む', '献身的'],
    careers: [
      {
        role: '人事・総務',
        reason: '従業員のニーズに寄り添い、組織の調和を保つことが得意。細やかな配慮で職場環境を整えられます。'
      },
      {
        role: 'カスタマーサポート',
        reason: '顧客の気持ちを理解し、丁寧に対応する力があります。忍耐強く問題解決に取り組めます。'
      },
      {
        role: '医療・福祉職',
        reason: '患者や利用者への献身的なケアが自然にできます。細部への注意力で安全性も確保できます。'
      },
      {
        role: '教育関連（小中学校教師）',
        reason: '生徒一人ひとりに寄り添い、成長を支援できます。ルーティンワークも丁寧にこなせます。'
      },
      {
        role: 'アシスタント・秘書',
        reason: '他者をサポートすることに喜びを感じ、細かい業務も正確に遂行できます。'
      }
    ],
    salaryRange: '400万円 - 700万円',
    color: '#10b981'
  },
  INFJ: {
    title: '提唱者',
    subtitle: 'The Counselor',
    description: '理想主義的で洞察力があり、深い意味や目的を追求します。人々の成長を支援することに情熱を注ぐビジョナリーです。',
    strengths: ['洞察力が深い', '理想を追求', '共感力が高い', '創造的', '献身的', '戦略的'],
    workStyle: ['意味のある仕事を求める', '長期的ビジョン', '人の成長を支援', '独自の視点', '深い理解'],
    careers: [
      {
        role: 'カウンセラー・心理士',
        reason: '深い共感力と洞察力で、クライアントの本質的な問題を理解できます。人の成長を支援することに情熱を注げます。'
      },
      {
        role: '組織開発コンサルタント',
        reason: '組織の潜在的な課題を見抜き、長期的な改善策を提案できます。理想的な組織像を描けます。'
      },
      {
        role: 'ライター・編集者',
        reason: '深いメッセージを込めた文章を書けます。読者の心に響く表現で価値観を伝えられます。'
      },
      {
        role: '人材育成・研修講師',
        reason: '個人の可能性を見抜き、成長を促すプログラムを設計できます。長期的な育成ビジョンを持てます。'
      },
      {
        role: 'キャリアコーチ',
        reason: '相手の本質的な価値観を理解し、意味のあるキャリアパスを一緒に描けます。'
      }
    ],
    salaryRange: '450万円 - 850万円',
    color: '#8b5cf6'
  },
  INTJ: {
    title: '建築家',
    subtitle: 'The Mastermind',
    description: '戦略的思考に優れ、独立心が強い。複雑な問題を解決し、革新的なシステムを構築することを好む知的なストラテジストです。',
    strengths: ['戦略的思考', '独立性が高い', '論理的', '革新的', '分析力', '決断力'],
    workStyle: ['長期計画を立てる', '効率を追求', '独自の方法', '完璧主義', '体系的'],
    careers: [
      {
        role: '戦略プランナー',
        reason: '長期的視点で複雑な戦略を構築できます。データと論理に基づいた意思決定が得意です。'
      },
      {
        role: 'データサイエンティスト',
        reason: '複雑なデータから本質的なパターンを見抜けます。独自のアルゴリズムで革新的な分析ができます。'
      },
      {
        role: 'システムアーキテクト',
        reason: '全体像を俯瞰しながら、効率的で拡張性の高いシステムを設計できます。技術的な完璧さを追求できます。'
      },
      {
        role: '研究開発職',
        reason: '独立して深く探求し、革新的なソリューションを生み出せます。理論と実践を結びつけられます。'
      },
      {
        role: 'CTO・技術責任者',
        reason: '技術戦略を立案し、組織全体の技術力を向上させられます。長期的なビジョンで技術投資を判断できます。'
      }
    ],
    salaryRange: '600万円 - 1200万円',
    color: '#6366f1'
  },
  ISTP: {
    title: '巨匠',
    subtitle: 'The Craftsman',
    description: '実践的で論理的、手を動かして問題を解決することを好みます。柔軟性があり、危機対応に強いトラブルシューターです。',
    strengths: ['問題解決力', '実践的', '冷静', '適応力が高い', '技術力', '効率的'],
    workStyle: ['実践を重視', '柔軟に対応', '論理的分析', '独立して作業', '即座に対応'],
    careers: [
      {
        role: 'エンジニア（機械・電気）',
        reason: '実際に手を動かして問題を解決することが得意。論理的思考で技術的課題に対処できます。'
      },
      {
        role: 'テクニシャン・整備士',
        reason: '機械の仕組みを理解し、効率的に修理・メンテナンスできます。即座の判断力が活きます。'
      },
      {
        role: 'ITトラブルシューター',
        reason: '冷静に問題を分析し、迅速に解決策を見つけられます。予期せぬトラブルにも柔軟に対応できます。'
      },
      {
        role: 'クラフトマン・職人',
        reason: '技術を磨き、高品質な製品を作り出せます。独立して作業することを好みます。'
      },
      {
        role: 'パイロット・操縦士',
        reason: '冷静な判断力と即座の対応力が求められる環境で力を発揮。技術的スキルを活かせます。'
      }
    ],
    salaryRange: '450万円 - 800万円',
    color: '#f59e0b'
  },
  ISFP: {
    title: '冒険家',
    subtitle: 'The Composer',
    description: '芸術的で感受性が豊か。調和を大切にし、自分の価値観に沿った仕事を求める自由な魂です。',
    strengths: ['創造的', '柔軟', '思いやりがある', '美的センス', '適応力', '協調性'],
    workStyle: ['自由な環境を好む', '価値観を重視', '実践的', '調和を大切に', '即興的'],
    careers: [
      {
        role: 'デザイナー（グラフィック・UI/UX）',
        reason: '美的センスと創造性を活かし、視覚的に魅力的な作品を生み出せます。自由な発想で表現できます。'
      },
      {
        role: 'アーティスト・イラストレーター',
        reason: '自分の価値観や感性を作品に込められます。独自のスタイルで表現する自由があります。'
      },
      {
        role: 'セラピスト（アート・音楽）',
        reason: '芸術を通じて人を癒すことができます。相手の感情に寄り添いながら支援できます。'
      },
      {
        role: 'インテリアコーディネーター',
        reason: '美的センスと実用性を両立させた空間を創造できます。クライアントの好みに柔軟に対応できます。'
      },
      {
        role: 'フォトグラファー',
        reason: '瞬間の美しさを捉え、感性豊かに表現できます。自由な働き方で創造性を発揮できます。'
      }
    ],
    salaryRange: '350万円 - 700万円',
    color: '#ec4899'
  },
  INFP: {
    title: '仲介者',
    subtitle: 'The Healer',
    description: '理想主義的で創造的。自分の価値観を大切にし、意味のある仕事を通じて世界をより良くしたいと考える夢想家です。',
    strengths: ['創造的', '共感力が高い', '理想を追求', '柔軟', '思いやり', '独創的'],
    workStyle: ['意味を重視', '独自の視点', '価値観に基づく', '創造的表現', '深い理解'],
    careers: [
      {
        role: 'ライター・作家',
        reason: '深い感情や理想を文章で表現できます。自分の価値観を込めた作品で人々に影響を与えられます。'
      },
      {
        role: 'カウンセラー',
        reason: '深い共感力で相手の痛みを理解し、癒しを提供できます。意味のある支援活動に情熱を注げます。'
      },
      {
        role: 'クリエイター（動画・音楽）',
        reason: '独創的なアイデアで人々の心に響く作品を生み出せます。自由な表現で理想を追求できます。'
      },
      {
        role: '非営利団体スタッフ',
        reason: '社会的意義のある活動に取り組めます。理想の実現に向けて献身的に働けます。'
      },
      {
        role: 'アーティスト',
        reason: '内面の世界を芸術作品として表現できます。自分らしさを大切にしながら創作できます。'
      }
    ],
    salaryRange: '350万円 - 750万円',
    color: '#a855f7'
  },
  INTP: {
    title: '論理学者',
    subtitle: 'The Architect',
    description: '論理的で分析的、理論や概念を探求することを好みます。独創的なアイデアを生み出す知的な探求者です。',
    strengths: ['分析力が高い', '論理的', '独創的', '客観的', '理論的', '革新的'],
    workStyle: ['理論を重視', '独立して考える', '革新的アプローチ', '深く探求', '体系的'],
    careers: [
      {
        role: '研究者（学術・企業）',
        reason: '理論を深く探求し、新しい知見を生み出せます。独立して思考し、革新的な発見ができます。'
      },
      {
        role: 'プログラマー・ソフトウェアエンジニア',
        reason: '論理的思考でエレガントなコードを書けます。複雑な問題を独創的なアルゴリズムで解決できます。'
      },
      {
        role: 'データアナリスト',
        reason: 'データから本質的なパターンを見抜けます。客観的な分析で新しい洞察を提供できます。'
      },
      {
        role: '科学者（物理・化学・数学）',
        reason: '理論的枠組みを構築し、自然現象を解明できます。深い探求心で未知の領域に挑戦できます。'
      },
      {
        role: 'システムエンジニア',
        reason: '複雑なシステムを論理的に設計できます。効率性と拡張性を追求した設計が得意です。'
      }
    ],
    salaryRange: '500万円 - 1000万円',
    color: '#3b82f6'
  },
  ESTP: {
    title: '起業家',
    subtitle: 'The Dynamo',
    description: 'エネルギッシュで行動的。現実的な問題解決を得意とし、リスクを恐れず新しいことに挑戦する行動派です。',
    strengths: ['行動力がある', '現実的', '適応力が高い', '交渉力', '決断力', '社交的'],
    workStyle: ['即座に行動', '実践重視', 'リスクを取る', 'ダイナミック', '柔軟'],
    careers: [
      {
        role: '営業（法人・個人）',
        reason: '即座の判断力と交渉力で成果を出せます。人との関わりを楽しみながら結果を追求できます。'
      },
      {
        role: '起業家・経営者',
        reason: 'リスクを恐れず新しいビジネスに挑戦できます。迅速な意思決定で市場機会を捉えられます。'
      },
      {
        role: 'イベントプランナー',
        reason: '現場で即座に対応し、ダイナミックなイベントを成功させられます。エネルギッシュに動き回れます。'
      },
      {
        role: 'トレーダー（株式・為替）',
        reason: '瞬時の判断力とリスク管理能力で利益を生み出せます。変化の激しい環境で力を発揮できます。'
      },
      {
        role: 'セールスマネージャー',
        reason: 'チームを率いて高い目標を達成できます。現場主義で実践的なアドバイスができます。'
      }
    ],
    salaryRange: '500万円 - 1500万円',
    color: '#ef4444'
  },
  ESFP: {
    title: 'エンターテイナー',
    subtitle: 'The Performer',
    description: '社交的で楽しいことが好き。人々を楽しませ、活気ある環境を作ることを得意とする人気者です。',
    strengths: ['社交的', '楽観的', '柔軟', '実践的', '親しみやすい', 'エネルギッシュ'],
    workStyle: ['人と関わる', '楽しい雰囲気', '即興的', '活気がある', '協調的'],
    careers: [
      {
        role: 'イベントコーディネーター',
        reason: '人々を楽しませることが得意で、活気あるイベントを企画・運営できます。即興的な対応も得意です。'
      },
      {
        role: 'PR・広報',
        reason: '社交性を活かして人脈を広げ、ポジティブなイメージを発信できます。人を惹きつける魅力があります。'
      },
      {
        role: '販売・接客',
        reason: '親しみやすさで顧客との関係を築けます。楽しい雰囲気で購買意欲を高められます。'
      },
      {
        role: 'エンターテイナー（MC・タレント）',
        reason: '人前で輝き、観客を楽しませることができます。エネルギッシュなパフォーマンスが得意です。'
      },
      {
        role: 'ホスピタリティ（ホテル・旅行）',
        reason: 'ゲストを温かくもてなし、楽しい体験を提供できます。柔軟に対応して満足度を高められます。'
      }
    ],
    salaryRange: '400万円 - 800万円',
    color: '#f97316'
  },
  ENFP: {
    title: '広報運動家',
    subtitle: 'The Champion',
    description: '熱意があり創造的。新しい可能性を見出し、人々にインスピレーションを与えることを好む情熱家です。',
    strengths: ['創造的', '熱意がある', '共感力が高い', '柔軟', '社交的', 'インスピレーション'],
    workStyle: ['可能性を探る', '人とつながる', '革新的', '自由な発想', '多様性を尊重'],
    careers: [
      {
        role: 'マーケター',
        reason: '創造的なアイデアで人々の心を動かすキャンペーンを企画できます。新しい可能性を見出せます。'
      },
      {
        role: 'クリエイティブディレクター',
        reason: '革新的なビジョンでチームを導き、インスピレーションを与えられます。自由な発想で表現できます。'
      },
      {
        role: 'コンサルタント（組織開発・人材）',
        reason: '人の可能性を引き出し、組織に変革をもたらせます。多様な視点で課題を解決できます。'
      },
      {
        role: 'ジャーナリスト・記者',
        reason: '好奇心と熱意で新しいストーリーを発掘できます。人々に影響を与える記事を書けます。'
      },
      {
        role: 'PR・ブランドマネージャー',
        reason: '熱意を持ってブランドの魅力を伝えられます。人とのつながりを活かして認知度を高められます。'
      }
    ],
    salaryRange: '450万円 - 900万円',
    color: '#ec4899'
  },
  ENTP: {
    title: '討論者',
    subtitle: 'The Visionary',
    description: '知的好奇心が旺盛で、議論や新しいアイデアを楽しみます。革新的な解決策を見つけることを得意とする挑戦者です。',
    strengths: ['革新的', '論理的', '適応力が高い', '説得力がある', '知的', '戦略的'],
    workStyle: ['アイデアを探求', '議論を楽しむ', '挑戦を求める', '柔軟に対応', '革新的'],
    careers: [
      {
        role: '起業家・スタートアップ創業者',
        reason: '革新的なアイデアでビジネスを立ち上げられます。リスクを恐れず新しい市場に挑戦できます。'
      },
      {
        role: '戦略コンサルタント',
        reason: '論理的思考で複雑な問題を解決できます。説得力のある提案でクライアントを導けます。'
      },
      {
        role: '発明家・イノベーター',
        reason: '既存の枠にとらわれず、革新的なソリューションを生み出せます。知的好奇心で探求できます。'
      },
      {
        role: 'ストラテジスト',
        reason: '多角的な視点で戦略を立案できます。議論を通じて最適解を見つけられます。'
      },
      {
        role: 'プロダクトマネージャー',
        reason: '革新的な製品を企画し、論理的に開発を推進できます。柔軟に方向転換しながら成功に導けます。'
      }
    ],
    salaryRange: '550万円 - 1300万円',
    color: '#8b5cf6'
  },
  ESTJ: {
    title: '幹部',
    subtitle: 'The Supervisor',
    description: '組織力があり、効率的に物事を進めることを得意とします。リーダーシップを発揮し、秩序を重視する管理者です。',
    strengths: ['リーダーシップ', '組織力', '効率的', '決断力', '責任感', '実践的'],
    workStyle: ['計画的', 'ルールを重視', '結果志向', '明確な指示', '体系的'],
    careers: [
      {
        role: '管理職・部門長',
        reason: '明確な指示でチームを率い、効率的に目標を達成できます。組織の秩序を保ちながら成果を出せます。'
      },
      {
        role: 'プロジェクトマネージャー',
        reason: '計画的にプロジェクトを推進し、確実に完遂できます。リソース管理と進捗管理が得意です。'
      },
      {
        role: '経営者・CEO',
        reason: '組織全体を統率し、効率的な運営ができます。明確なビジョンで会社を成長させられます。'
      },
      {
        role: 'オペレーションマネージャー',
        reason: '業務プロセスを最適化し、効率性を追求できます。ルールに基づいた運営で安定性を保てます。'
      },
      {
        role: 'ディレクター（営業・製造）',
        reason: '結果志向で部門を牽引できます。実践的なアプローチで具体的な成果を生み出せます。'
      }
    ],
    salaryRange: '600万円 - 1200万円',
    color: '#dc2626'
  },
  ESFJ: {
    title: '領事官',
    subtitle: 'The Provider',
    description: '協調性が高く、他者をサポートすることに喜びを感じます。調和のとれた環境を作ることを大切にする支援者です。',
    strengths: ['協調性が高い', 'サポート力', '責任感', '社交的', '組織力', '思いやり'],
    workStyle: ['チームワーク重視', '人を助ける', '組織的', '調和を保つ', '献身的'],
    careers: [
      {
        role: '人事・人材開発',
        reason: '従業員の成長を支援し、組織の調和を保てます。人の気持ちに寄り添いながら制度を運用できます。'
      },
      {
        role: 'イベントマネージャー',
        reason: 'チームワークを活かしてイベントを成功させられます。参加者全員が楽しめる環境を作れます。'
      },
      {
        role: 'カスタマーサービスマネージャー',
        reason: '顧客満足度を高めながら、チームを育成できます。サポート体制を組織的に構築できます。'
      },
      {
        role: '教育関連（学校運営・教務）',
        reason: '生徒や教職員を支援し、学校全体の調和を保てます。責任感を持って運営に携われます。'
      },
      {
        role: 'コミュニティマネージャー',
        reason: '人々をつなぎ、温かいコミュニティを育てられます。メンバーのニーズに応えながら運営できます。'
      }
    ],
    salaryRange: '450万円 - 800万円',
    color: '#14b8a6'
  },
  ENFJ: {
    title: '主人公',
    subtitle: 'The Teacher',
    description: 'カリスマ性があり、人々を導くことを得意とします。他者の成長を支援し、ポジティブな変化を生み出すリーダーです。',
    strengths: ['リーダーシップ', '共感力が高い', 'インスピレーション', '組織力', 'カリスマ性', '献身的'],
    workStyle: ['人を導く', 'ビジョンを共有', 'チームを育てる', '調和を重視', '影響力を発揮'],
    careers: [
      {
        role: 'チームリーダー・マネージャー',
        reason: 'カリスマ性でチームを鼓舞し、メンバーの成長を支援できます。ビジョンを共有して目標達成に導けます。'
      },
      {
        role: 'トレーナー・研修講師',
        reason: '人々にインスピレーションを与え、成長を促せます。共感力で受講者の心を掴めます。'
      },
      {
        role: 'キャリアコーチ',
        reason: '相手の可能性を引き出し、理想のキャリアを実現する支援ができます。献身的にサポートできます。'
      },
      {
        role: '人材開発・組織開発',
        reason: '人と組織の成長を戦略的に支援できます。ポジティブな変化を生み出すプログラムを企画できます。'
      },
      {
        role: 'プロジェクトリーダー',
        reason: 'チームの調和を保ちながら、影響力を発揮してプロジェクトを成功に導けます。'
      }
    ],
    salaryRange: '550万円 - 1000万円',
    color: '#06b6d4'
  },
  ENTJ: {
    title: '指揮官',
    subtitle: 'The Commander',
    description: '戦略的で決断力があり、目標達成に向けて効率的に行動します。リーダーシップを発揮し、組織を導く指揮官です。',
    strengths: ['戦略的思考', 'リーダーシップ', '決断力', '効率的', '自信がある', '目標志向'],
    workStyle: ['目標志向', '長期計画', '効率を追求', '明確な指示', '結果重視'],
    careers: [
      {
        role: '経営者・CEO',
        reason: '戦略的ビジョンで組織を牽引し、大胆な意思決定で成長を実現できます。リーダーシップで組織を変革できます。'
      },
      {
        role: 'ディレクター・事業部長',
        reason: '部門全体を統率し、効率的に目標を達成できます。長期計画で持続的な成長を実現できます。'
      },
      {
        role: '戦略コンサルタント',
        reason: '複雑な経営課題を分析し、効果的な戦略を提案できます。自信を持ってクライアントを導けます。'
      },
      {
        role: 'プロジェクトリーダー（大規模）',
        reason: '大規模プロジェクトを統率し、確実に成功に導けます。明確な指示で多様なステークホルダーをまとめられます。'
      },
      {
        role: 'CXO（CFO・COO等）',
        reason: '専門領域で戦略を立案し、組織全体の効率性を高められます。結果重視で成果を出せます。'
      }
    ],
    salaryRange: '700万円 - 1500万円',
    color: '#7c3aed'
  }
};

// Load and display results
window.addEventListener('DOMContentLoaded', () => {
  const resultContent = document.getElementById('resultContent');

  try {
    // Check for URL parameter first
    const urlParams = new URLSearchParams(window.location.search);
    const urlType = urlParams.get('type');

    // Get result from localStorage or URL
    const mbtiResult = urlType || localStorage.getItem('mbtiResult');
    const mbtiScores = JSON.parse(localStorage.getItem('mbtiScores') || '{}');

    if (!mbtiResult || !mbtiTypes[mbtiResult]) {
      resultContent.innerHTML = `
        <div style="text-align: center; padding: 40px 20px;">
          <p style="color: var(--muted); margin-bottom: 24px;">診断結果が見つかりませんでした。</p>
          <a href="index.html" class="primary">診断を受ける</a>
        </div>
      `;
      return;
    }

    // Character images mapping
    const characterImages = {
      ISTJ: 'istj_character_1764820836030.png',
      ISFJ: 'isfj_character_1764820861873.png',
      INFJ: 'infj_character_1764820877789.png',
      INTJ: 'intj_character_1764820911426.png',
      ISTP: 'istp_character_1764820932813.png',
      ISFP: 'isfp_character_1764820949356.png',
      INFP: 'infp_character_1764820964542.png'
    };

    const typeData = mbtiTypes[mbtiResult];
    const hasImage = characterImages[mbtiResult];
    const imageHTML = hasImage
      ? `<img src="/Users/takedakoto/.gemini/antigravity/brain/32f3cc00-cc02-43a7-b20c-a603aaf0db40/${characterImages[mbtiResult]}" alt="${mbtiResult} character" style="width: 180px; height: 180px; object-fit: contain; margin: 0 auto 20px; display: block; border-radius: 50%; background: rgba(255,255,255,0.5); padding: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.1);">`
      : '';

    // Build career cards HTML
    const careerCardsHTML = typeData.careers.map(career => `
      <div class="career-card">
        <h4 class="career-role">${career.role}</h4>
        <p class="career-reason">${career.reason}</p>
      </div>
    `).join('');

    // Build result HTML
    resultContent.innerHTML = `
      <div class="result-header">
        ${imageHTML}
        <div class="result-type" style="color: ${typeData.color}">${mbtiResult}</div>
        <h2 class="result-title">${typeData.title}</h2>
        <p class="result-subtitle" style="color: var(--muted); font-size: 1.1rem; margin-bottom: 16px;">${typeData.subtitle}</p>
        <p class="result-description">${typeData.description}</p>
      </div>
      
      <div class="traits-grid">
        <div class="trait-card">
          <h3>💪 強み</h3>
          <ul>
            ${typeData.strengths.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        
        <div class="trait-card">
          <h3>⚙️ 働き方</h3>
          <ul>
            ${typeData.workStyle.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        
        <div class="trait-card" style="grid-column: 1 / -1;">
          <h3>💰 想定年収レンジ</h3>
          <p style="font-size: 1.5rem; font-weight: 700; color: ${typeData.color}; margin-top: 12px;">
            ${typeData.salaryRange}
          </p>
          <p style="color: var(--muted); font-size: 0.9rem; margin-top: 8px;">
            ※経験・スキル・業界により変動します
          </p>
        </div>
      </div>
      
      <div class="careers-section">
        <h3 class="careers-title">🎯 あなたに向いている職業</h3>
        <p class="careers-subtitle">あなたの性格特性を活かせる具体的な職業と、その理由を紹介します</p>
        <div class="careers-grid">
          ${careerCardsHTML}
        </div>
      </div>
      
      <div style="margin-top: 48px; text-align: center;">
        <a href="gallery.html" class="secondary" style="display: inline-block; margin-right: 16px;">全16タイプを見る</a>
        <a href="index.html" class="secondary" style="display: inline-block;">もう一度診断する</a>
      </div>
    `;

  } catch (error) {
    console.error('Error loading results:', error);
    resultContent.innerHTML = `
      <div style="text-align: center; padding: 40px 20px;">
        <p style="color: var(--muted); margin-bottom: 24px;">結果の読み込み中にエラーが発生しました。</p>
        <a href="index.html" class="primary">診断をやり直す</a>
      </div>
    `;
  }
});
