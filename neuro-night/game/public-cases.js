// Original fictional teaching scenarios for a Taiwanese neurosurgery R2 night shift.
// These are decision and communication exercises, not clinical orders or dosing guidance.
// The clinical content still requires neurosurgeon review before educational release.
//
// The template schema is preserved: each case has call/again, bedside states, steps,
// results, labs and a debrief card. Each step uses best/ok/bad choices and next links.
// No scenario uses the template CPR game. An unsuccessful path pauses for team review.
//
// Additional teaching metadata:
// baseline: the documented pre-event neurological state.
// support: a senior resident's one-time coaching hint.
// sources: [{ title, url }] primary-source references for the debrief.
// examInspiration: verified exam concept or an explicitly labelled clinical extension.
// option.skill: assessment, escalation or handover, for learning feedback.
// step.rationale: the scenario-specific reason for the preferred answer.
// step.references: [{ title, url, scope }] evidence and its applicability limits.
// Non-preferred options each include why; the debrief can explain every choice.
// All vitals, labs, names, times and clinical courses are fictional game data.

export const PUBLIC_CALLS = [
  {
    "id": "new",
    "short": "新病人交接完成",
    "need": "phone",
    "bed": "03B",
    "visit": "v-new",
    "text": "醫師，{bed} 頭傷觀察病人剛上來，你剛才評估過的神經狀態沒有變，我們再核對一下觀察計畫。",
    "phone": "核對觀察頻率與回報條件，確認接班",
    "phoneReply": "怡君：「好，前後紀錄與觀察計畫都確認了。」",
    "sleepNote": "沒有回覆，護理師需要再聯絡你確認交接。"
  },
  {
    "id": "ins",
    "short": "安靜環境仍睡不著",
    "need": "phone",
    "bed": "08A",
    "visit": "v-ins",
    "night": true,
    "text": "醫師，{bed} 說睡不著；你剛評估過他，目前意識、呼吸及神經觀察未變，也沒有新疼痛，想再確認睡眠計畫。",
    "phone": "核對既定計畫，先改善環境並約定追蹤",
    "phoneReply": "小雯：「收到，先按計畫調整環境；狀況有變會再回報。」",
    "sleepNote": "等不到回覆，護理師得再追一次；這通需要確認計畫。"
  },
  {
    "id": "iv",
    "short": "輸液醫囑需要確認",
    "need": "phone",
    "bed": "03A",
    "visit": "v-iv",
    "text": "醫師，{bed} 的輸液快結束了，人和生命徵象都沒有新變化，想請你核對下一段醫囑。",
    "phone": "查看病歷、輸入輸出與原醫囑後確認計畫",
    "phoneReply": "怡君：「好，我依核對後的醫囑執行。」",
    "sleepNote": "未確認醫囑，護理師需要重新聯絡，不能直接照原袋續接。"
  },
  {
    "id": "fam",
    "short": "家屬安排接送",
    "need": "phone",
    "bed": "11A",
    "visit": "v-fam",
    "text": "醫師，{bed} 家屬想安排明天接送，問大約何時能確認出院。病人目前沒有新不舒服。",
    "phone": "說明需白班評估確認，留下聯絡方式與更新時間",
    "phoneReply": "佳穎：「好，我轉達，也把家屬聯絡方式留在交班。」",
    "sleepNote": "家屬仍不清楚安排，護理師需要再次協調。"
  }
];

export const DAWN_CALLS = [
  {
    "id": "stool",
    "short": "排便計畫追蹤",
    "need": "phone",
    "bed": "08A",
    "visit": "v-stool",
    "text": "醫師，{bed} 還沒排便，但沒有腹痛、嘔吐或腹脹，有排氣；你先前評估的狀況沒變，想確認今天的排便計畫。",
    "phone": "核對既定計畫與用藥，列入白班追蹤",
    "phoneReply": "小雯：「收到，有新的腹部症狀我再回報。」",
    "sleepNote": "計畫沒有被確認，白班需要重新追問。"
  },
  {
    "id": "bp",
    "short": "清晨血壓趨勢回報",
    "need": "phone",
    "bed": "03B",
    "visit": "v-bp",
    "text": "醫師，{bed} 清晨血壓 148/86，與整晚差不多、在這床醫囑範圍內，神經狀態與症狀沒有變，跟你確認交班。",
    "phone": "核對這床目標與趨勢，確認繼續觀察及回報條件",
    "phoneReply": "怡君：「好，趨勢和個別目標一起留給白班。」",
    "sleepNote": "仍需回覆確認，不能把單一次血壓數字當成忽略電話的理由。"
  }
];

export const DEEP_CALLS = [
  {
    "id": "temp",
    "short": "體溫變化追蹤",
    "need": "phone",
    "bed": "11A",
    "visit": "v-temp",
    "text": "醫師，{bed} 體溫 37.8 度，你稍早評估過、目前無新症狀，其他生命徵象及神經狀態未變，想確認後續追蹤。",
    "phone": "核對個別計畫，確認再評估時間與變化時回報",
    "phoneReply": "佳穎：「好，按這床計畫追蹤，有變化立即聯絡。」",
    "sleepNote": "護理師需要明確的追蹤安排，稍後還會再聯絡。"
  }
];

export const AFTER_PHONE = [
  "你把重點寫進交班，才發現咖啡已經涼了。",
  "手機安靜下來。便當：現在輪到我了嗎？",
  "護理師記得那個細微變化，你記得把它說給資深醫師聽。"
];

export const PUBLIC_CASES = [
  {
    "id": "ptrauma",
    "bed": "03C",
    "nurse": "怡君",
    "name": "陳先生",
    "who": "陳先生 · 29 歲 · 車禍頭部外傷",
    "short": "剛才還會聊天，現在反應慢",
    "baseline": "急診轉入：GCS E4V5M6；瞳孔左右 3 mm、對光反應有；四肢可遵從指令。初次 CT 為小量硬膜上血腫，團隊決定住院密切觀察。",
    "support": "資深醫師：「先說跟上一筆差在哪裡。氣道、呼吸、循環與床邊血糖別漏掉；有意識或局部神經變化，別等影像報告才找人。」",
    "examInspiration": "靈感：98 年第一次醫學（一）第 5 題的外傷後意識變化與硬膜上出血；本案為原創延伸，不是原題改答案。",
    "sources": [
      {
        "title": "考選部｜98 年第一次醫學（一）第 5 題",
        "url": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?c=103&code=098020&q=1&s=c011&t=Q"
      },
      {
        "title": "NICE NG232｜頭部外傷評估、觀察與惡化",
        "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations"
      },
      {
        "title": "AHRQ TeamSTEPPS｜SBAR",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"
      },
      {
        "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      }
    ],
    "call": "醫師，{bed} 的車禍病人剛剛還會跟家屬聊天，現在叫他反應比較慢，還吐了一次。",
    "again": "醫師，{bed} 的狀況還沒釐清，現在比剛才更讓人擔心，請立即到床邊一起評估。",
    "phone": "先照原交班觀察，我晚一點再過去",
    "callWhy": "這是新出現的變化；原先的穩定狀態不能代替現在的床邊評估。",
    "intro": "怡君：「交班時他會正常對答，這次需要重複叫才睜眼。我把前一筆紀錄和剛測的生命徵象帶來了。」",
    "introLate": "怡君：「交班時他會正常對答，這次需要重複叫才睜眼。我把前一筆紀錄和剛測的生命徵象帶來了。」 護理師補充：「這段時間症狀持續，請一起重新確認。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "與基準相同",
      "團隊接手"
    ],
    "extraWarn": [
      "需追蹤"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          148,
          86
        ],
        "spo2": 97,
        "mind": "叫喚才睜眼，回答混亂",
        "head": "待重新評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          148,
          86
        ],
        "spo2": 97,
        "mind": "E3V4M6；血糖 108",
        "head": "右瞳孔 4 mm、反應遲緩",
        "calm": false
      },
      "worse": {
        "hr": 68,
        "bp": [
          168,
          90
        ],
        "spo2": 97,
        "mind": "反應較前更差",
        "head": "右瞳孔反應更慢",
        "calm": false
      },
      "managed": {
        "hr": 82,
        "bp": [
          144,
          82
        ],
        "spo2": 97,
        "mind": "神經狀態仍異常，持續監測",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "這次電話最重要的訊息，是「跟剛才不一樣」。到床邊先做什麼？",
        "options": [
          {
            "id": "assess",
            "text": "立即評估 ABC、血糖與 GCS 分項，核對瞳孔、四肢及變化時間",
            "grade": "best",
            "min": 2,
            "next": "call",
            "say": "床邊確認 E3V4M6，右側瞳孔反應變慢；沒有低血糖。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "sleep",
            "text": "車禍後累了，讓他再睡一下",
            "grade": "bad",
            "min": 6,
            "why": "本題中，新出現的意識變化不能直接歸因疲倦。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "numbers",
            "text": "血壓和血氧尚可，先等下一次例行觀察",
            "grade": "bad",
            "min": 6,
            "why": "本題中，生命徵象看似穩定，仍可能有重要的神經學惡化。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "目前是頭傷後新意識變化，先取得可比較的神經檢查並確認基本生理狀態，才能辨認真正惡化及可逆因素。單憑「累了」或尚可的血壓血氧，無法解釋本題的變化。",
        "references": [
          {
            "title": "NICE NG232 §1.9.10–1.9.15｜神經觀察與惡化",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷神經觀察與惡化再評估；本題的數值、順序與選項比較是虛構情境推論，非完整處置流程。"
          }
        ]
      },
      "call": {
        "ask": "已確認意識與瞳孔變化。你怎麼向資深醫師報告？",
        "options": [
          {
            "id": "sbar",
            "text": "說清楚原先與目前的 GCS、瞳孔、時間軸及生命徵象，請立即共同評估",
            "grade": "best",
            "min": 3,
            "next": "image",
            "say": "資深醫師：「收到，我現在來。持續監測，我們同步安排緊急影像與必要支援。」",
            "skill": "escalation"
          },
          {
            "id": "ctfirst",
            "text": "等 CT 完成再打電話，資料會比較完整",
            "grade": "bad",
            "min": 6,
            "why": "本題中，通報與安排影像可以同步；等齊所有資料可能延誤團隊介入。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "vague",
            "text": "只說「他怪怪的」，請資深醫師有空再來",
            "grade": "ok",
            "min": 3,
            "why": "本題中，具體的基準、變化與急迫性才能幫助團隊分配資源。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "已確認意識與瞳孔變化，提供前後差異並提出立即支援需求，能讓資深醫師判斷急迫性。影像安排可與通報並行；資料完整不應成為此時延後求援的理由。",
        "references": [
          {
            "title": "NICE NG232 §1.4.16、§1.9.15｜神外討論與影像",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持意識／局部神經惡化時神外討論及考慮即時 CT；正式報告與聯絡的安排依院內流程。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜SBAR",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
            "scope": "支持有結構地傳達病況、背景、評估與需求；題目所選神經欄位依此個案挑選。"
          }
        ]
      },
      "image": {
        "ask": "影像工作站顯示：血腫較前增加，出現占位效應。下一步？",
        "options": [
          {
            "id": "team",
            "text": "由神外團隊緊急評估處置，協調監測、轉送與相關團隊",
            "grade": "best",
            "min": 5,
            "next": "handover",
            "say": "影像和臨床變化一起交給資深醫師及主治醫師；手術與加護安排由團隊決定。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "report",
            "text": "等正式報告簽核，再決定是否聯絡主治",
            "grade": "bad",
            "min": 6,
            "why": "本題中，已知臨床惡化時，不能把正式報告當成啟動支援的前提。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "lucid",
            "text": "沒有完整清明期，不像硬膜上出血",
            "grade": "bad",
            "min": 6,
            "why": "本題中，清明期只是典型考點，並不是必要條件。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "本題同時有臨床惡化與影像增加的占位效應，最合適的是立即由神外團隊整合處置與轉送。是否有典型清明期，以及正式報告是否簽完，都不足以抵銷目前的警訊。",
        "references": [
          {
            "title": "NICE NG232 §1.4.16、§1.9.15｜神外討論與影像",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持意識／局部神經惡化時神外討論及考慮即時 CT；正式報告與聯絡的安排依院內流程。"
          }
        ]
      },
      "handover": {
        "ask": "轉送前，哪一份交班能讓下一個團隊接得住？",
        "options": [
          {
            "id": "closed",
            "text": "交代神經變化、影像、已聯絡對象與待辦，確認接收者回覆",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "怡君：「轉送監測和接收單位都確認了。」你終於把「剛剛還好好的」變成一條清楚的時間軸。",
            "skill": "handover",
            "outcome": "stable"
          },
          {
            "id": "done",
            "text": "只記「已通知資深醫師」就離開",
            "grade": "ok",
            "min": 2,
            "why": "本題中，交班要包含病情與未完成事項，並確認有人承接。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "安全交接需要讓接收者知道發生什麼、做過什麼、還缺什麼，以及由誰接著追。確認對方收到並承接，比單純記錄「已通知」更能減少責任與資訊落差。",
        "references": [
          {
            "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持交接資訊、待辦、責任與接收確認；本題的臨床內容與追蹤時間仍須依病人決定。"
          }
        ]
      }
    },
    "results": {
      "stable": "團隊完成評估與交接，後續處置持續進行"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「跟上一筆相比又有變化，我已請同事一起支援。」",
      "log": "陳先生的狀態需要立即重新評估"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "這一段先暫停。資深醫師與團隊接手評估；遊戲不以失誤次數預測真實病人的結局。請回看關鍵線索，再從床邊練習一次。"
    },
    "labs": {
      "rows": [
        [
          "血糖 Glucose",
          108,
          "mg/dL",
          "70–140（情境示意）"
        ],
        [
          "鈉 Na",
          138,
          "mmol/L",
          "135–145"
        ],
        [
          "血紅素 Hb",
          12.2,
          "g/dL",
          "12–16（情境示意）"
        ]
      ],
      "note": "這是虛構情境的輔助資料。抽血結果不能取代床邊評估，也不能用正常數值排除神經急症；檢查項目與參考範圍須依實際病人及院內規範決定。"
    },
    "card": {
      "title": "剛才還會聊天，現在反應慢｜晨會帶走的事",
      "points": [
        "追蹤 GCS 分項、瞳孔及局部神經變化，而非只看總分。",
        "正常血氧與血壓不能排除顱內病況惡化。",
        "國考的清明期是辨識線索，不是排除條件。",
        "通報、影像與安全轉送須由團隊協調。"
      ]
    }
  },
  {
    "id": "pcrani",
    "bed": "04A",
    "nurse": "怡君",
    "name": "林女士",
    "who": "林女士 · 56 歲 · 開顱腫瘤切除 POD 0",
    "short": "術後不太醒，是麻醉還沒退嗎",
    "baseline": "恢復室交班：E4V5M6，雙側瞳孔 3 mm、反應有，右手肌力 5/5。回病房兩小時後出現變化。",
    "support": "資深醫師：「不要用『麻醉還沒退』把變化蓋掉。先比對恢復室神經基準、現在 ABC 與用藥時間；新局部徵象要立刻升級。」",
    "examInspiration": "延伸情境：把神經學定位與病況惡化辨識，轉化成術後交班任務；未宣稱對應特定國考原題。",
    "sources": [
      {
        "title": "NICE CG50｜住院病人惡化辨識與回應",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      },
      {
        "title": "NICE NG232｜頭部外傷評估、觀察與惡化",
        "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations"
      },
      {
        "title": "AHRQ TeamSTEPPS｜SBAR",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"
      },
      {
        "title": "AHRQ TeamSTEPPS｜Communication Examples：溝通不確定性",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/index.html"
      }
    ],
    "call": "醫師，{bed} 剛開完刀的林女士現在比較難叫醒，右手握力也比回來時弱。",
    "again": "醫師，{bed} 的狀況還沒釐清，現在比剛才更讓人擔心，請立即到床邊一起評估。",
    "phone": "先照原交班觀察，我晚一點再過去",
    "callWhy": "這是新出現的變化；原先的穩定狀態不能代替現在的床邊評估。",
    "intro": "怡君：「她回病房時能自己拿水杯，剛才右手拿不起來。家屬問是不是麻醉還沒退。」",
    "introLate": "怡君：「她回病房時能自己拿水杯，剛才右手拿不起來。家屬問是不是麻醉還沒退。」 護理師補充：「這段時間症狀持續，請一起重新確認。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "與基準相同",
      "團隊接手"
    ],
    "extraWarn": [
      "需追蹤"
    ],
    "states": {
      "start": {
        "hr": 92,
        "bp": [
          158,
          88
        ],
        "spo2": 97,
        "mind": "呼喚後短暫睜眼",
        "head": "右手較前無力",
        "calm": false
      },
      "assessed": {
        "hr": 92,
        "bp": [
          158,
          88
        ],
        "spo2": 97,
        "mind": "E3V4M6；血糖正常",
        "head": "右手 3/5，較前下降",
        "calm": false
      },
      "worse": {
        "hr": 82,
        "bp": [
          170,
          92
        ],
        "spo2": 97,
        "mind": "叫喚反應更差",
        "head": "右手無力持續",
        "calm": false
      },
      "managed": {
        "hr": 90,
        "bp": [
          154,
          86
        ],
        "spo2": 97,
        "mind": "異常仍需處理，監測中",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "家屬說「可能只是麻醉還沒退」。你如何確認？",
        "options": [
          {
            "id": "baseline",
            "text": "評估 ABC、血糖與完整神經狀態，比對恢復室紀錄及用藥時間",
            "grade": "best",
            "min": 2,
            "next": "escalate",
            "say": "右手從 5/5 變為 3/5，意識較前變差。藥物可能有影響，但無法用它解釋完所有變化。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "drug",
            "text": "直接歸因止痛藥，先讓她睡",
            "grade": "bad",
            "min": 6,
            "why": "本題有新的右手無力與意識下降，單用藥物解釋不夠；藥物仍是鑑別之一，但不能因此跳過重新評估。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "pain",
            "text": "先追加鎮靜，讓她不要躁動",
            "grade": "bad",
            "min": 6,
            "why": "本題中，未釐清神經狀態前追加鎮靜，可能掩蓋變化並影響呼吸。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "此病人返室時曾能對答且右手有力，現在的新變化值得重新評估。把神經基準、基本生理狀態與用藥時間一起核對，有助避免過早歸因麻醉或止痛藥。",
        "references": [
          {
            "title": "NICE CG50 §1.9–1.13｜臨床擔憂、升級與照護計畫",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持按臨床擔憂啟動回應、評估處置效果與照護層級；不是開顱術後專科指引，具體病因須團隊判斷。"
          }
        ]
      },
      "escalate": {
        "ask": "資深醫師正在另一床。你要怎麼協調？",
        "options": [
          {
            "id": "call",
            "text": "明確報告新右手無力及意識下降，要求即時支援與緊急影像評估",
            "grade": "best",
            "min": 3,
            "next": "review",
            "say": "資深醫師安排支援到床旁，並向主治醫師報告。護理師持續記錄神經變化。",
            "skill": "escalation"
          },
          {
            "id": "round",
            "text": "等早上查房再一起看，現在先寫病程",
            "grade": "bad",
            "min": 6,
            "why": "本題中，急性術後神經變化不適合等例行查房。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "alone",
            "text": "自己先處理到底，免得資深醫師覺得我不會",
            "grade": "bad",
            "min": 6,
            "why": "本題中，及時提出具體支援需求是能力的一部分。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "新局部無力合併意識下降，已構成需要及時支援的臨床擔憂。用具體變化與急迫需求通報，讓團隊協調床邊評估及影像；等待查房或獨自承擔都可能延誤。",
        "references": [
          {
            "title": "NICE CG50 §1.9–1.13｜臨床擔憂、升級與照護計畫",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持按臨床擔憂啟動回應、評估處置效果與照護層級；不是開顱術後專科指引，具體病因須團隊判斷。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜SBAR",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
            "scope": "支持有結構地傳達病況、背景、評估與需求；題目所選神經欄位依此個案挑選。"
          }
        ]
      },
      "review": {
        "ask": "緊急 CT 顯示術區出血與占位變化；團隊正在討論處置。你現在的工作？",
        "options": [
          {
            "id": "parallel",
            "text": "協助安全監測與轉送，整理用藥、檢查與家屬聯絡資料",
            "grade": "best",
            "min": 4,
            "next": "handover",
            "say": "團隊分工開始。你和怡君核對待辦，而不是在護理站等一句「處理好了」。",
            "skill": "assessment",
            "state": "managed"
          },
          {
            "id": "consent",
            "text": "只顧著找家屬簽文件，先把監測放旁邊",
            "grade": "bad",
            "min": 6,
            "why": "本題中，溝通與文件不能取代持續監測和團隊照護。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "normal",
            "text": "抽血正常，影像可能沒那麼重要",
            "grade": "bad",
            "min": 6,
            "why": "本題中，抽血正常不能排除顱內結構性問題。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "影像異常後仍要持續照護病人。監測、轉送準備與必要資料整理可分工同步進行；文件與抽血結果都不能取代對目前神經惡化的處理。",
        "references": [
          {
            "title": "NICE CG50 §1.9–1.13｜臨床擔憂、升級與照護計畫",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持按臨床擔憂啟動回應、評估處置效果與照護層級；不是開顱術後專科指引，具體病因須團隊判斷。"
          }
        ]
      },
      "handover": {
        "ask": "家屬再問「是不是麻醉的關係？」怎麼說比較合適？",
        "options": [
          {
            "id": "explain",
            "text": "說明發現新的神經變化，團隊正在確認原因與處置，交代下一次更新時間",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "家屬：「好，我們在這裡等消息。」你把承諾更新的時間也寫進交班。",
            "skill": "handover",
            "outcome": "stable"
          },
          {
            "id": "promise",
            "text": "先保證只是暫時的，讓家屬放心",
            "grade": "ok",
            "min": 2,
            "why": "本題中，原因與預後未釐清時，不應承諾一定恢復。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "病因與預後尚在釐清，應說明已發現的變化、正在做的事與何時更新。這能提供可依循的資訊，又避免用未經確認的「一定會恢復」承諾安撫家屬。",
        "references": [
          {
            "title": "AHRQ TeamSTEPPS｜Communication Examples：溝通不確定性",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/index.html",
            "scope": "支持表達目前判斷、承認不確定性、邀請疑問並提供追蹤；本題更新時間是情境溝通安排。"
          }
        ]
      }
    },
    "results": {
      "stable": "團隊完成評估與交接，後續處置持續進行"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「跟上一筆相比又有變化，我已請同事一起支援。」",
      "log": "林女士的狀態需要立即重新評估"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "這一段先暫停。資深醫師與團隊接手評估；遊戲不以失誤次數預測真實病人的結局。請回看關鍵線索，再從床邊練習一次。"
    },
    "labs": {
      "rows": [
        [
          "血糖 Glucose",
          108,
          "mg/dL",
          "70–140（情境示意）"
        ],
        [
          "鈉 Na",
          138,
          "mmol/L",
          "135–145"
        ],
        [
          "血紅素 Hb",
          12.2,
          "g/dL",
          "12–16（情境示意）"
        ]
      ],
      "note": "這是虛構情境的輔助資料。抽血結果不能取代床邊評估，也不能用正常數值排除神經急症；檢查項目與參考範圍須依實際病人及院內規範決定。"
    },
    "card": {
      "title": "術後不太醒，是麻醉還沒退嗎｜晨會帶走的事",
      "points": [
        "術後評估要有可比較的恢復室／病房基準。",
        "藥物、代謝與結構性原因都要考慮，避免過早定論。",
        "出現新局部神經缺損，要及時升級並同步評估。",
        "向家屬說清楚已知、未知與下一次更新。"
      ]
    }
  },
  {
    "id": "pdrain",
    "bed": "06A",
    "nurse": "小雯",
    "name": "黃先生",
    "who": "黃先生 · 62 歲 · aSAH 合併水腦，留置 EVD",
    "short": "EVD 沒有引流，人也變慢了",
    "baseline": "神經觀察區／加護團隊共同照護：E4V5M6；EVD 依主治醫囑設定，由受訓人員照護；上一班仍有引流。",
    "support": "資深醫師：「先看人，再看管。意識變化合併引流異常需要即時通報；核對設定與紀錄，但不要自己沖管或任意改高度。」",
    "examInspiration": "延伸情境：腦脊髓液循環、蜘蛛膜下腔出血與水腦；EVD 照護細節來自臨床來源，非國考標準答案。",
    "sources": [
      {
        "title": "AHA/ASA 2023｜動脈瘤性蜘蛛膜下腔出血",
        "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know"
      },
      {
        "title": "NHS GGC｜External ventricular drain management",
        "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf"
      },
      {
        "title": "NICE CG50 §1.9–1.13｜臨床擔憂、升級與照護計畫",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      },
      {
        "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      }
    ],
    "call": "醫師，{bed} 的 EVD 這段時間沒有引流，黃先生也比剛才嗜睡，我已經請同事來一起看。",
    "again": "醫師，{bed} 的狀況還沒釐清，現在比剛才更讓人擔心，請立即到床邊一起評估。",
    "phone": "先照原交班觀察，我晚一點再過去",
    "callWhy": "這是新出現的變化；原先的穩定狀態不能代替現在的床邊評估。",
    "intro": "小雯：「他剛才還能回答日期，現在要叫好幾次。我把引流紀錄和原醫囑拿過來了。」",
    "introLate": "小雯：「他剛才還能回答日期，現在要叫好幾次。我把引流紀錄和原醫囑拿過來了。」 護理師補充：「這段時間症狀持續，請一起重新確認。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "與基準相同",
      "團隊接手"
    ],
    "extraWarn": [
      "需追蹤"
    ],
    "states": {
      "start": {
        "hr": 86,
        "bp": [
          152,
          84
        ],
        "spo2": 97,
        "mind": "嗜睡，反應較慢",
        "head": "EVD 無新引流",
        "calm": false
      },
      "assessed": {
        "hr": 86,
        "bp": [
          152,
          84
        ],
        "spo2": 97,
        "mind": "E3V4M6",
        "head": "引流異常待釐清",
        "calm": false
      },
      "worse": {
        "hr": 72,
        "bp": [
          168,
          88
        ],
        "spo2": 97,
        "mind": "反應持續變差",
        "head": "引流異常",
        "calm": false
      },
      "managed": {
        "hr": 84,
        "bp": [
          150,
          84
        ],
        "spo2": 97,
        "mind": "持續神經監測中",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "你先處理哪件事？",
        "options": [
          {
            "id": "patient",
            "text": "先評估 ABC、意識及瞳孔，和前一筆比較，同步呼叫神外支援",
            "grade": "best",
            "min": 2,
            "next": "system",
            "say": "床邊確認意識確實下降。你報告變化，資深醫師立刻加入處理。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "volume",
            "text": "先把引流量記成 0，等下一小時再看",
            "grade": "bad",
            "min": 6,
            "why": "本題中，不能只看引流數字，病人的神經狀態已經改變。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "flush",
            "text": "先自行沖管，讓它通了再說",
            "grade": "bad",
            "min": 6,
            "why": "本題有意識變化，應即時評估與通報；自行沖管可能帶來風險，任何管路處置須由有權限及訓練的人員依院內流程決定。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "引流異常同時伴隨意識下降，先評估人並立即求援，較能把握可能的神經惡化。只記錄數字或先自行處理管路，都可能錯失病人的整體狀況。",
        "references": [
          {
            "title": "NHS GGC EVD 管理｜引流異常與神經惡化",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持疑似阻塞或 GCS 下降即時報告、不要自行疏通；是當地流程，設定、轉送與操作須依院內授權。"
          },
          {
            "title": "NICE CG50 §1.9–1.13｜臨床擔憂、升級與照護計畫",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持按臨床擔憂啟動回應、評估處置效果與照護層級；不是開顱術後專科指引，具體病因須團隊判斷。"
          }
        ]
      },
      "system": {
        "ask": "資深醫師到床邊前，你與受訓護理師可以一起做什麼？",
        "options": [
          {
            "id": "verify",
            "text": "核對醫囑、管路外觀與引流趨勢；保持既定設定，回報疑點",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你們把病人變化、引流紀錄與觀察到的異常一次說清楚；沒有擅自改設定。",
            "skill": "assessment"
          },
          {
            "id": "lower",
            "text": "自行把引流裝置降低，讓它多流一點",
            "grade": "bad",
            "min": 6,
            "why": "本題尚未確認異常原因，任意改設定可能造成不適當引流；應保持既定醫囑並由具權限團隊評估。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "ignore",
            "text": "只要裝置還接著，就先排除管路問題",
            "grade": "bad",
            "min": 6,
            "why": "本題中，裝置連接完整並不能排除功能異常。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "在支援到場前，核對原醫囑與紀錄、觀察裝置外觀，可提供有用線索。任意調整設定或自行疏通屬另一層級的處置；本題不把零引流直接等同阻塞。",
        "references": [
          {
            "title": "NHS GGC EVD 管理｜引流異常與神經惡化",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持疑似阻塞或 GCS 下降即時報告、不要自行疏通；是當地流程，設定、轉送與操作須依院內授權。"
          }
        ]
      },
      "plan": {
        "ask": "團隊擔心水腦或其他顱內問題。下一步怎麼配合？",
        "options": [
          {
            "id": "team",
            "text": "協助緊急影像與神經重症評估，轉送時由受訓人員依院內流程照護 EVD",
            "grade": "best",
            "min": 5,
            "next": "handover",
            "say": "加護與神外團隊接手評估原因；監測與管路照護責任已經分配。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "move",
            "text": "請家屬先自行推病床去 CT",
            "grade": "bad",
            "min": 6,
            "why": "本題中，轉送過程需要相應監測與受訓人員照護，不能交給家屬自行處理。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "diagnosis",
            "text": "看到沒有引流，就直接認定是阻塞",
            "grade": "ok",
            "min": 3,
            "why": "本題中，沒有引流有不同可能，需結合病況、裝置設定與團隊評估。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "神經變化與引流異常需要團隊整合評估。協調檢查、監測及受訓人員轉送，是 R2 能完成的安全分工；病因與是否調整引流仍由具權限團隊判斷。",
        "references": [
          {
            "title": "NHS GGC EVD 管理｜引流異常與神經惡化",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持疑似阻塞或 GCS 下降即時報告、不要自行疏通；是當地流程，設定、轉送與操作須依院內授權。"
          },
          {
            "title": "NICE CG50 §1.9–1.13｜臨床擔憂、升級與照護計畫",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持按臨床擔憂啟動回應、評估處置效果與照護層級；不是開顱術後專科指引，具體病因須團隊判斷。"
          }
        ]
      },
      "handover": {
        "ask": "晨會最需要留下哪組資訊？",
        "options": [
          {
            "id": "record",
            "text": "前後神經狀態、引流變化、設定核對、通報與後續處置計畫",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "小雯：「這樣下一班不用重新猜發生什麼事。」你把未完成的追蹤也列上。",
            "skill": "handover",
            "outcome": "stable"
          },
          {
            "id": "zero",
            "text": "只寫「EVD 0 mL，已告知」",
            "grade": "ok",
            "min": 2,
            "why": "本題中，僅記錄量與通報不足以傳達神經變化、責任分工及後續計畫。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "將神經狀態、引流趨勢、核對過的設定與待辦一起交接，接班者才知道要追什麼。單記 0 mL 與已告知，缺少判讀變化與承接後續的資訊。",
        "references": [
          {
            "title": "NHS GGC EVD 管理｜引流異常與神經惡化",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持疑似阻塞或 GCS 下降即時報告、不要自行疏通；是當地流程，設定、轉送與操作須依院內授權。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持交接資訊、待辦、責任與接收確認；本題的臨床內容與追蹤時間仍須依病人決定。"
          }
        ]
      }
    },
    "results": {
      "stable": "團隊完成評估與交接，後續處置持續進行"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「跟上一筆相比又有變化，我已請同事一起支援。」",
      "log": "黃先生的狀態需要立即重新評估"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "這一段先暫停。資深醫師與團隊接手評估；遊戲不以失誤次數預測真實病人的結局。請回看關鍵線索，再從床邊練習一次。"
    },
    "labs": {
      "rows": [
        [
          "血糖 Glucose",
          108,
          "mg/dL",
          "70–140（情境示意）"
        ],
        [
          "鈉 Na",
          138,
          "mmol/L",
          "135–145"
        ],
        [
          "血紅素 Hb",
          12.2,
          "g/dL",
          "12–16（情境示意）"
        ]
      ],
      "note": "這是虛構情境的輔助資料。抽血結果不能取代床邊評估，也不能用正常數值排除神經急症；檢查項目與參考範圍須依實際病人及院內規範決定。"
    },
    "card": {
      "title": "EVD 沒有引流，人也變慢了｜晨會帶走的事",
      "points": [
        "神經狀態的變化比單一引流數字更重要。",
        "疑似 EVD 異常須即時通報，不自行沖管或任意調整。",
        "aSAH 合併水腦需有神外與神經重症團隊照護。",
        "引流、設定與病況的時間軸要一起交班。"
      ]
    }
  },
  {
    "id": "pspine",
    "bed": "07A",
    "nurse": "小雯",
    "name": "吳先生",
    "who": "吳先生 · 67 歲 · 腰椎減壓術 POD 0",
    "short": "術後腳抬不起來，不能只說痛",
    "baseline": "術後返室：雙腳可主動抬起，肌力均 5/5；沒有新麻木。今晚需追蹤下肢神經功能及排尿狀態。",
    "support": "資深醫師：「把疼痛造成不敢動，和真正新無力分清楚。左右肌力、感覺、會陰與膀胱症狀、發生時間都要問；不要等影像才通報。」",
    "examInspiration": "延伸情境：脊髓／神經根功能與術後神經變化；未宣稱對應特定國考原題，臨床評估參考 BSN 2024 共識。",
    "sources": [
      {
        "title": "BSN 2024｜術後脊椎硬膜外血腫共識",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/"
      },
      {
        "title": "NICE CG50｜住院病人惡化辨識與回應",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      },
      {
        "title": "AHRQ TeamSTEPPS｜SBAR",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"
      },
      {
        "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      }
    ],
    "call": "醫師，{bed} 腰椎術後的吳先生說右腳現在抬不太起來，比回來時差，我想請你一起看。",
    "again": "醫師，{bed} 的狀況還沒釐清，現在比剛才更讓人擔心，請立即到床邊一起評估。",
    "phone": "先照原交班觀察，我晚一點再過去",
    "callWhy": "這是新出現的變化；原先的穩定狀態不能代替現在的床邊評估。",
    "intro": "小雯：「回來時兩腳都能抬，剛才右腳抬不起來。他說有點麻，也還沒解尿。」",
    "introLate": "小雯：「回來時兩腳都能抬，剛才右腳抬不起來。他說有點麻，也還沒解尿。」 護理師補充：「這段時間症狀持續，請一起重新確認。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "與基準相同",
      "團隊接手"
    ],
    "extraWarn": [
      "需追蹤"
    ],
    "states": {
      "start": {
        "hr": 96,
        "bp": [
          142,
          82
        ],
        "spo2": 97,
        "mind": "清醒，擔心右腳",
        "head": "新右腳無力",
        "calm": false
      },
      "assessed": {
        "hr": 96,
        "bp": [
          142,
          82
        ],
        "spo2": 97,
        "mind": "清醒，能配合檢查",
        "head": "右腳肌力較前下降",
        "calm": false
      },
      "worse": {
        "hr": 102,
        "bp": [
          148,
          86
        ],
        "spo2": 97,
        "mind": "清醒，麻與無力持續",
        "head": "神經變化待處理",
        "calm": false
      },
      "managed": {
        "hr": 94,
        "bp": [
          140,
          80
        ],
        "spo2": 97,
        "mind": "清醒，持續評估中",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "術後喊痛又抬不起腳，先怎麼釐清？",
        "options": [
          {
            "id": "exam",
            "text": "檢查雙側肌力與感覺，比對術前後基準，詢問會陰感覺與膀胱症狀",
            "grade": "best",
            "min": 3,
            "next": "report",
            "say": "發現右腳力量確實較前下降。你記下最後正常時間，並確認症狀的進展。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "pain",
            "text": "認定是傷口痛，先請他不要想太多",
            "grade": "bad",
            "min": 6,
            "why": "本題中，疼痛不能自動解釋新出現的神經功能變化。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "walk",
            "text": "先請他下床走看看，走了就知道",
            "grade": "bad",
            "min": 6,
            "why": "本題中，新無力時先確保安全並評估，不以行走測試取代檢查。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "返室時可抬腳、現在卻新出現無力，需先取得可比較的左右神經檢查與相關感覺／膀胱資訊。疼痛可能限制動作，但不應在檢查前直接排除神經缺損。",
        "references": [
          {
            "title": "BSN 2024 共識｜術後神經監測與急性惡化",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察與新缺損的緊急評估；壓迫只是需排除的原因，不由症狀單獨確診。"
          }
        ]
      },
      "report": {
        "ask": "確定是新出現的單側無力。你怎麼做？",
        "options": [
          {
            "id": "sbar",
            "text": "立即通報手術團隊，提供左右神經檢查、時間軸與膀胱症狀",
            "grade": "best",
            "min": 3,
            "next": "workup",
            "say": "資深醫師：「我到床邊。我們要緊急確認原因，安排適當影像與處置。」",
            "skill": "escalation"
          },
          {
            "id": "morning",
            "text": "等早上復健師來做完整評估",
            "grade": "bad",
            "min": 6,
            "why": "本題中，急性術後神經變化不能等例行復健評估。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "complete",
            "text": "先把整份病歷抄完，再聯絡資深醫師",
            "grade": "ok",
            "min": 7,
            "why": "本題中，關鍵資訊足以啟動支援；完整文件可以同步補齊。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "新神經缺損可能涉及需要迅速處理的術後原因，故應及時聯絡手術團隊。先提供關鍵時間與檢查資料即可啟動支援，完整文件可同步補齊。",
        "references": [
          {
            "title": "BSN 2024 共識｜術後神經監測與急性惡化",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察與新缺損的緊急評估；壓迫只是需排除的原因，不由症狀單獨確診。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜SBAR",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
            "scope": "支持有結構地傳達病況、背景、評估與需求；題目所選神經欄位依此個案挑選。"
          }
        ]
      },
      "workup": {
        "ask": "團隊評估需排除術後壓迫等急症。影像還在協調，你能做什麼？",
        "options": [
          {
            "id": "track",
            "text": "持續監測神經變化、確保安全，協調緊急檢查與接收團隊",
            "grade": "best",
            "min": 5,
            "next": "handover",
            "say": "轉送與檢查優先順序確認；任何新的變化都即時回報給手術團隊。",
            "skill": "assessment",
            "state": "managed"
          },
          {
            "id": "wait",
            "text": "已經通知資深醫師，先回去睡",
            "grade": "bad",
            "min": 6,
            "why": "本題中，通報後仍需確認責任承接與監測計畫。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "diagnose",
            "text": "直接向家屬宣告一定是術後血腫",
            "grade": "ok",
            "min": 3,
            "why": "本題中，需排除的原因不等於已確診，不能先下定論。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "病因還未確定，應持續追蹤變化並協調緊急檢查與責任承接。通報不代表照護工作已結束；「需排除壓迫」也不等於已確診血腫。",
        "references": [
          {
            "title": "BSN 2024 共識｜術後神經監測與急性惡化",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察與新缺損的緊急評估；壓迫只是需排除的原因，不由症狀單獨確診。"
          }
        ]
      },
      "handover": {
        "ask": "交班時如何描述，最不容易漏接？",
        "options": [
          {
            "id": "pending",
            "text": "說明前後肌力、感覺／膀胱症狀、時間及待查結果，指定追蹤者",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "白班接手者重述待追蹤影像與目前神經狀態。這次交班不是只有一句「腳比較沒力」。",
            "skill": "handover",
            "outcome": "stable"
          },
          {
            "id": "short",
            "text": "只寫「術後右腳無力，續觀」",
            "grade": "ok",
            "min": 2,
            "why": "本題中，沒有基準、時間與具體追蹤安排，可能造成再次延誤。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "前後肌力、感覺／膀胱症狀與時間能表達嚴重度及趨勢；待查結果、追蹤者與接收確認，則讓後續工作真正有人承接。",
        "references": [
          {
            "title": "BSN 2024 共識｜術後神經監測與急性惡化",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察與新缺損的緊急評估；壓迫只是需排除的原因，不由症狀單獨確診。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持交接資訊、待辦、責任與接收確認；本題的臨床內容與追蹤時間仍須依病人決定。"
          }
        ]
      }
    },
    "results": {
      "stable": "團隊完成評估與交接，後續處置持續進行"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「跟上一筆相比又有變化，我已請同事一起支援。」",
      "log": "吳先生的狀態需要立即重新評估"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "這一段先暫停。資深醫師與團隊接手評估；遊戲不以失誤次數預測真實病人的結局。請回看關鍵線索，再從床邊練習一次。"
    },
    "labs": {
      "rows": [
        [
          "血糖 Glucose",
          108,
          "mg/dL",
          "70–140（情境示意）"
        ],
        [
          "鈉 Na",
          138,
          "mmol/L",
          "135–145"
        ],
        [
          "血紅素 Hb",
          12.2,
          "g/dL",
          "12–16（情境示意）"
        ]
      ],
      "note": "這是虛構情境的輔助資料。抽血結果不能取代床邊評估，也不能用正常數值排除神經急症；檢查項目與參考範圍須依實際病人及院內規範決定。"
    },
    "card": {
      "title": "術後腳抬不起來，不能只說痛｜晨會帶走的事",
      "points": [
        "新無力、感覺改變及膀胱症狀須放在一起評估。",
        "疼痛與真正神經缺損可能同時存在。",
        "急性術後變化需立即聯絡手術團隊。",
        "不要以單一症狀直接宣告病因或預後。"
      ]
    }
  },
  {
    "id": "ppain",
    "bed": "08C",
    "nurse": "小雯",
    "name": "周女士",
    "who": "周女士 · 48 歲 · 腰椎手術 POD 1",
    "short": "疼痛電話，也值得好好聽",
    "baseline": "交班：清醒，雙腳肌力 5/5，既有左小腿麻木未變；有疼痛處置計畫，需確認反應與副作用。",
    "support": "資深醫師：「疼痛是真實的。先確認是不是原本的痛、有沒有新的神經或呼吸變化，再依既定計畫處理，記得回頭看效果。」",
    "examInspiration": "延伸情境：術後評估與醫病溝通；未宣稱對應特定國考原題。",
    "sources": [
      {
        "title": "AANS｜腰痛與神經功能紅旗",
        "url": "https://www.aans.org/patients/conditions-treatments/low-back-pain/"
      },
      {
        "title": "NICE CG50｜住院病人惡化辨識與回應",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      },
      {
        "title": "BSN 2024 共識｜術後神經監測與急性惡化",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/"
      },
      {
        "title": "NICE NG180 §1.6.1–1.6.3｜個別化術後疼痛計畫",
        "url": "https://www.nice.org.uk/guidance/ng180/chapter/recommendations"
      },
      {
        "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      }
    ],
    "call": "醫師，{bed} 的周女士說傷口痛到睡不著，剛剛換姿勢也還是痛，想請你一起確認。",
    "again": "醫師，{bed} 的狀況還沒釐清，現在比剛才更讓人擔心，請立即到床邊一起評估。",
    "phone": "先照原交班觀察，我晚一點再過去",
    "callWhy": "這是新出現的變化；原先的穩定狀態不能代替現在的床邊評估。",
    "intro": "小雯：「她說今天比下午痛。我先測了生命徵象，還沒有自行追加藥。」",
    "introLate": "小雯：「她說今天比下午痛。我先測了生命徵象，還沒有自行追加藥。」 護理師補充：「這段時間症狀持續，請一起重新確認。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "與基準相同",
      "團隊接手"
    ],
    "extraWarn": [
      "需追蹤"
    ],
    "states": {
      "start": {
        "hr": 98,
        "bp": [
          138,
          82
        ],
        "spo2": 97,
        "mind": "清醒，疼痛影響睡眠",
        "head": "需確認有無新缺損",
        "calm": false
      },
      "assessed": {
        "hr": 98,
        "bp": [
          138,
          82
        ],
        "spo2": 97,
        "mind": "清醒，呼吸穩定",
        "head": "與基準相同",
        "calm": false
      },
      "worse": {
        "hr": 104,
        "bp": [
          146,
          86
        ],
        "spo2": 97,
        "mind": "疼痛持續，焦慮增加",
        "head": "需重新評估",
        "calm": false
      },
      "managed": {
        "hr": 84,
        "bp": [
          128,
          78
        ],
        "spo2": 97,
        "mind": "清醒，疼痛減輕",
        "head": "與基準相同",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "你要先補齊哪些資訊，才能決定這通電話怎麼處理？",
        "options": [
          {
            "id": "paincheck",
            "text": "了解疼痛位置與變化，核對肌力感覺、傷口、生命徵象與用藥紀錄",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "沒有新無力或感覺變化，傷口外觀無新異常；疼痛集中切口，與移動相關。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "ignore",
            "text": "術後本來就痛，請她忍耐",
            "grade": "bad",
            "min": 6,
            "why": "本題中，疼痛需要被評估與處理；不能用「正常」結束溝通。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "sleepdrug",
            "text": "只要睡著就不會痛，先加安眠藥",
            "grade": "bad",
            "min": 6,
            "why": "本題尚未完成疼痛與安全性評估，單純加鎮靜無法代替疼痛處理；若需鎮靜，應有適應症與相應監測。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "疼痛加重值得被聽見，也需要確認有無新的神經或全身變化。先取得疼痛特徵、神經基準與用藥資料，才能決定以既定計畫處理或需要升級。",
        "references": [
          {
            "title": "BSN 2024 共識｜術後神經監測與急性惡化",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察與新缺損的緊急評估；壓迫只是需排除的原因，不由症狀單獨確診。"
          },
          {
            "title": "NICE NG180 §1.6.1–1.6.3｜個別化術後疼痛計畫",
            "url": "https://www.nice.org.uk/guidance/ng180/chapter/recommendations",
            "scope": "支持考量共病、用藥、病人偏好及治療風險；本題沒有指定藥物，不能把一般圍術期建議直接當神外醫囑。"
          }
        ]
      },
      "plan": {
        "ask": "目前沒有新紅旗，已有可用的疼痛計畫。你怎麼做？",
        "options": [
          {
            "id": "orders",
            "text": "核對禁忌、既往用藥與醫囑，依團隊疼痛計畫處理並約定再評估",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你和小雯確認既定計畫，請她回報效果與呼吸、意識變化。病人知道你會再回來。",
            "skill": "assessment"
          },
          {
            "id": "scanall",
            "text": "沒有再評估就安排一整套緊急影像",
            "grade": "ok",
            "min": 5,
            "why": "本題已重新評估且沒有新的紅旗，先依個別疼痛計畫處理與追蹤較合適；若新症狀出現或臨床仍有疑慮，仍可升級並安排適當影像。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "more",
            "text": "不看用藥紀錄，直接重複原本所有止痛藥",
            "grade": "bad",
            "min": 6,
            "why": "本題中，需先核對已使用藥物、禁忌與安全性，避免重複或不當用藥。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "此題再評估未見新紅旗，已有個別疼痛計畫；先核對禁忌與已用藥物、依計畫處理並約定追蹤較合適。未經再評估的重複給藥或一律安排整套影像，沒有回應本題的風險與資訊。",
        "references": [
          {
            "title": "NICE NG180 §1.6.1–1.6.3｜個別化術後疼痛計畫",
            "url": "https://www.nice.org.uk/guidance/ng180/chapter/recommendations",
            "scope": "支持考量共病、用藥、病人偏好及治療風險；本題沒有指定藥物，不能把一般圍術期建議直接當神外醫囑。"
          }
        ]
      },
      "follow": {
        "ask": "再評估時疼痛減輕，意識與呼吸穩定、神經狀態未變。怎麼收尾？",
        "options": [
          {
            "id": "safety",
            "text": "記錄效果，告知新無力、麻木或意識／呼吸變化要立即回報",
            "grade": "best",
            "min": 4,
            "next": "done",
            "say": "周女士：「有好一點了，謝謝。」小雯把追蹤接回去。你回頭看便當：它已經進入冷藏口感。",
            "skill": "handover",
            "state": "managed",
            "outcome": "stable"
          },
          {
            "id": "end",
            "text": "既然不痛了，把後續神經觀察取消",
            "grade": "bad",
            "min": 6,
            "why": "本題中，疼痛改善不能取代原本的術後神經觀察。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "nochange",
            "text": "沒有留下處理與反應紀錄，直接離開",
            "grade": "ok",
            "min": 2,
            "why": "本題中，下一班需要知道做了什麼、效果如何及要追蹤什麼。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "疼痛改善後仍需確認安全性並留下處理反應；原本術後觀察不能因此取消。告知新神經、意識或呼吸變化的回報條件，讓病人與團隊知道何時再次求援。",
        "references": [
          {
            "title": "NICE NG180 §1.6.1–1.6.3｜個別化術後疼痛計畫",
            "url": "https://www.nice.org.uk/guidance/ng180/chapter/recommendations",
            "scope": "支持考量共病、用藥、病人偏好及治療風險；本題沒有指定藥物，不能把一般圍術期建議直接當神外醫囑。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持交接資訊、待辦、責任與接收確認；本題的臨床內容與追蹤時間仍須依病人決定。"
          }
        ]
      }
    },
    "results": {
      "stable": "完成疼痛評估與再評估，交代後續觀察與回報條件"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「跟上一筆相比又有變化，我已請同事一起支援。」",
      "log": "周女士的狀態需要立即重新評估"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "這一段先暫停。資深醫師與團隊接手評估；遊戲不以失誤次數預測真實病人的結局。請回看關鍵線索，再從床邊練習一次。"
    },
    "labs": {
      "rows": [
        [
          "血糖 Glucose",
          108,
          "mg/dL",
          "70–140（情境示意）"
        ],
        [
          "鈉 Na",
          138,
          "mmol/L",
          "135–145"
        ],
        [
          "血紅素 Hb",
          12.2,
          "g/dL",
          "12–16（情境示意）"
        ]
      ],
      "note": "這是虛構情境的輔助資料。抽血結果不能取代床邊評估，也不能用正常數值排除神經急症；檢查項目與參考範圍須依實際病人及院內規範決定。"
    },
    "card": {
      "title": "疼痛電話，也值得好好聽｜晨會帶走的事",
      "points": [
        "先比對疼痛與神經功能的基準，避免漏掉新變化。",
        "沒有紅旗也要重視疼痛，依個別化計畫處理。",
        "處理後要再評估效果與意識、呼吸等副作用。",
        "有效溝通能降低重複來電，也建立安全網。"
      ]
    }
  },
  {
    "id": "pseizure",
    "bed": "11C",
    "nurse": "佳穎",
    "name": "許先生",
    "who": "許先生 · 41 歲 · 顱內病灶住院中",
    "short": "抽完了，人卻還沒回來",
    "baseline": "下午 E4V5M6，能正常交談；已記錄既往發作史與藥物。這次抽搐由護理師目擊並開始計時。",
    "support": "資深醫師：「先處理 ABC、血糖與持續發作風險。抽動停止不代表腦內發作一定停止；意識沒有恢復要找原因，必要時 EEG。」",
    "examInspiration": "靈感：114 年第一次醫學（五）第 2 題的急症處置優先順序；本案以神外病房反覆發作情境延伸。",
    "sources": [
      {
        "title": "考選部｜114 年第一次醫學（五）第 1、2 題",
        "url": "https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?c=302&code=114020&q=1&s=0105&t=Q"
      },
      {
        "title": "NICE NG217｜癲癇重積狀態與持續發作",
        "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
      },
      {
        "title": "NICE｜持續 EEG 與不明原因意識障礙",
        "url": "https://www.nice.org.uk/advice/mib279/chapter/The-technology"
      },
      {
        "title": "AHRQ TeamSTEPPS｜SBAR",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"
      },
      {
        "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      }
    ],
    "call": "醫師，{bed} 的許先生剛剛全身抽搐，現在抽動停了但還沒恢復意識；我有記開始和停止時間。",
    "again": "醫師，{bed} 的狀況還沒釐清，現在比剛才更讓人擔心，請立即到床邊一起評估。",
    "phone": "先照原交班觀察，我晚一點再過去",
    "callWhy": "這是新出現的變化；原先的穩定狀態不能代替現在的床邊評估。",
    "intro": "佳穎：「第一次抽了兩分鐘，沒有清醒，又抽了一次。我已經請同事來支援。」",
    "introLate": "佳穎：「第一次抽了兩分鐘，沒有清醒，又抽了一次。我已經請同事來支援。」 護理師補充：「這段時間症狀持續，請一起重新確認。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "與基準相同",
      "團隊接手"
    ],
    "extraWarn": [
      "需追蹤"
    ],
    "states": {
      "start": {
        "hr": 116,
        "bp": [
          150,
          88
        ],
        "spo2": 94,
        "mind": "未恢復原先意識",
        "head": "反覆發作後未清醒",
        "calm": false
      },
      "assessed": {
        "hr": 112,
        "bp": [
          146,
          84
        ],
        "spo2": 96,
        "mind": "持續意識障礙；血糖正常",
        "head": "需緊急團隊評估",
        "calm": false
      },
      "worse": {
        "hr": 126,
        "bp": [
          158,
          88
        ],
        "spo2": 91,
        "mind": "再次抽動，意識未恢復",
        "head": "反覆發作",
        "calm": false
      },
      "managed": {
        "hr": 104,
        "bp": [
          140,
          82
        ],
        "spo2": 97,
        "mind": "支援團隊持續評估中",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "反覆抽搐之間沒有恢復意識，最先的優先順序是？",
        "options": [
          {
            "id": "abc",
            "text": "立即呼叫支援，評估 ABC、血糖並記錄發作時間，依急救流程處理",
            "grade": "best",
            "min": 1,
            "next": "escalate",
            "say": "團隊到床邊協助呼吸與循環評估。血糖正常，反覆發作且未恢復意識的風險仍需處理。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "scan",
            "text": "先離開床邊排 CT，等照完再處理",
            "grade": "bad",
            "min": 6,
            "why": "本題反覆發作且未恢復意識，當下需急救評估與支援；影像可同步協調或在適當穩定與監測後進行，不應先離開床邊只處理排程。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "rest",
            "text": "抽動停了就當作睡著，先關燈讓他休息",
            "grade": "bad",
            "min": 6,
            "why": "本題中，抽動停止不等於已恢復；反覆發作間未恢復意識是重要警訊。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "此病人反覆發作且中間沒有恢復意識，需及時評估呼吸循環、可逆因素與持續發作風險。影像可協助找病因，但不應取代當下的急救評估與求援。",
        "references": [
          {
            "title": "NICE NG217 §7.1｜癲癇重積狀態的緊急處理",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持即時急救、辨識可逆原因並依個別計畫處理；反覆發作與意識未恢復的風險不能靠單次短暫停抽排除。"
          }
        ]
      },
      "escalate": {
        "ask": "你向資深醫師／急救團隊報告什麼？",
        "options": [
          {
            "id": "timing",
            "text": "報告每次發作時間、間隔意識、目前 ABC、血糖及既往用藥",
            "grade": "best",
            "min": 3,
            "next": "eeg",
            "say": "團隊依院內急救與抗發作流程處理，並評估病因及監護需求。",
            "skill": "escalation"
          },
          {
            "id": "minute",
            "text": "未滿很久，不必啟動緊急處理",
            "grade": "bad",
            "min": 6,
            "why": "本題中，持續或反覆發作且未恢復意識，不能為了湊時間門檻而等待。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "oral",
            "text": "意識還沒恢復，先餵平常的口服藥",
            "grade": "bad",
            "min": 6,
            "why": "本題意識尚未恢復、吞嚥安全未確認，直接餵口服藥有風險；急性用藥途徑由團隊依病況與院內流程決定。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "每次發作時間、發作間的意識及目前生理狀態，能讓團隊辨識風險並按院內流程處理。不能因單次發作較短而忽略反覆且未恢復的情境，也不宜在吞嚥安全未確認時餵口服藥。",
        "references": [
          {
            "title": "NICE NG217 §7.1｜癲癇重積狀態的緊急處理",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持即時急救、辨識可逆原因並依個別計畫處理；反覆發作與意識未恢復的風險不能靠單次短暫停抽排除。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜SBAR",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
            "scope": "支持有結構地傳達病況、背景、評估與需求；題目所選神經欄位依此個案挑選。"
          }
        ]
      },
      "eeg": {
        "ask": "可見抽動已停止，但意識仍未恢復。接下來怎麼判斷？",
        "options": [
          {
            "id": "causes",
            "text": "持續監測，評估發作後狀態、藥物、代謝／結構性原因及非痙攣性發作，協調 EEG",
            "grade": "best",
            "min": 4,
            "next": "handover",
            "say": "團隊同步評估影像與 EEG 的必要性；不把尚未清醒直接當成「只是累」。",
            "skill": "assessment",
            "state": "managed"
          },
          {
            "id": "certainty",
            "text": "沒抽就是發作結束，可以直接排除癲癇",
            "grade": "bad",
            "min": 6,
            "why": "本題中，非痙攣性發作可能沒有明顯肢體抽動，需由團隊評估。",
            "say": "護理師陪你重新核對目前的狀況。"
          },
          {
            "id": "onlyct",
            "text": "只要 CT 沒新出血，就不用再找原因",
            "grade": "bad",
            "min": 6,
            "why": "本題中，CT 無新出血不能排除發作、代謝或其他意識障礙原因。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "可見抽動停止後仍未清醒，可能是發作後狀態、藥物或其他原因，也可能仍有非痙攣性發作。持續評估並由團隊決定 EEG／影像，優於用「沒抽」或單張 CT 排除所有原因。",
        "references": [
          {
            "title": "NICE MIB279｜The technology：持續 EEG 適用情境",
            "url": "https://www.nice.org.uk/advice/mib279/chapter/The-technology",
            "scope": "引述共識支持持續不明意識障礙時評估非痙攣性發作；這是技術簡報而非完整治療指引，也不表示必須使用某品牌設備。"
          },
          {
            "title": "NICE NG217 §7.1｜癲癇重積狀態的緊急處理",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持即時急救、辨識可逆原因並依個別計畫處理；反覆發作與意識未恢復的風險不能靠單次短暫停抽排除。"
          }
        ]
      },
      "handover": {
        "ask": "這床如何交給接收團隊？",
        "options": [
          {
            "id": "timeline",
            "text": "交代發作時間軸、意識恢復情況、已做處置及待追蹤 EEG／檢查，確認承接",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "佳穎：「開始與停止時間都在這裡。」你把她第一時間的紀錄放進交班，沒有漏掉最重要的線索。",
            "skill": "handover",
            "outcome": "stable"
          },
          {
            "id": "summary",
            "text": "只交「抽搐一次，目前沒抽」",
            "grade": "ok",
            "min": 2,
            "why": "本題中，省略反覆發作與未恢復意識，會讓接收者低估風險。",
            "say": "護理師陪你重新核對目前的狀況。"
          }
        ],
        "rationale": "交接需保留反覆發作與意識未恢復的關鍵時間軸，連同已做處置和待查事項確認承接。只說「目前沒抽」會遺漏仍存在的風險與後續工作。",
        "references": [
          {
            "title": "NICE NG217 §7.1｜癲癇重積狀態的緊急處理",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持即時急救、辨識可逆原因並依個別計畫處理；反覆發作與意識未恢復的風險不能靠單次短暫停抽排除。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜Handoff、I-PASS、Check-Back",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持交接資訊、待辦、責任與接收確認；本題的臨床內容與追蹤時間仍須依病人決定。"
          }
        ]
      }
    },
    "results": {
      "stable": "團隊完成評估與交接，後續處置持續進行"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「跟上一筆相比又有變化，我已請同事一起支援。」",
      "log": "許先生的狀態需要立即重新評估"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "這一段先暫停。資深醫師與團隊接手評估；遊戲不以失誤次數預測真實病人的結局。請回看關鍵線索，再從床邊練習一次。"
    },
    "labs": {
      "rows": [
        [
          "血糖 Glucose",
          108,
          "mg/dL",
          "70–140（情境示意）"
        ],
        [
          "鈉 Na",
          138,
          "mmol/L",
          "135–145"
        ],
        [
          "血紅素 Hb",
          12.2,
          "g/dL",
          "12–16（情境示意）"
        ]
      ],
      "note": "這是虛構情境的輔助資料。抽血結果不能取代床邊評估，也不能用正常數值排除神經急症；檢查項目與參考範圍須依實際病人及院內規範決定。"
    },
    "card": {
      "title": "抽完了，人卻還沒回來｜晨會帶走的事",
      "points": [
        "反覆發作間未恢復意識，是需要緊急處理的線索。",
        "ABC、血糖與即時支援優先，不因等影像而延誤。",
        "抽動停止但意識不恢復時，仍需考慮非痙攣性發作等原因。",
        "時間軸、處置與待查項目是重要交班資訊。"
      ]
    }
  },
  {
    "id": "pich",
    "bed": "04B",
    "nurse": "怡君",
    "name": "林先生",
    "who": "林先生 · 76 歲 · 心房顫動服用抗凝藥，腦出血轉入觀察",
    "short": "抗凝藥吃了哪一種，現在差很多",
    "baseline": "交班 GCS E4V5M6、左手 4/5；CT 顯示右基底核出血。轉院用藥清單只寫「抗凝藥」，尚未核實名稱與最後服藥時間。",
    "support": "資深醫師：「先核對這床最關鍵的條件與資料缺口，再說目前疑慮、下一步和需要的支援。」",
    "examInspiration": "國考相關概念的原創臨床延伸，無對應已核實國考題號；本次依國際指引編寫，尚待神外醫師審閱。",
    "sources": [
      {
        "title": "Canadian Stroke Best Practices｜抗凝相關腦出血緊急處理",
        "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage"
      },
      {
        "title": "Thrombosis Canada｜DOAC 凝血檢驗解讀",
        "url": "https://thrombosiscanada.ca/hcp/practice/clinical_guides?guideID=USEANDINTERPRETATIONOFLABORATO&language=en-ca"
      }
    ],
    "call": "醫師，{bed} 現在左手更抬不起來，家屬拿來一袋藥，請一起核對。",
    "again": "醫師，{bed} 的狀況還沒有釐清，請到床邊一起評估。",
    "phone": "先依原交班觀察，晚點再評估",
    "callWhy": "這次有新的症狀或資料缺口，需要重新評估與確認計畫。",
    "intro": "怡君：「現在左手更抬不起來，家屬拿來一袋藥，請一起核對。」",
    "introLate": "怡君：「症狀持續，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合病史評估"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "E4V4M6，左手較前無力",
        "head": "需結合病史評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "E4V4M6，左手較前無力",
        "head": "需結合病史評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "E4V4M6，左手較前無力",
        "head": "症狀持續，待重新評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "E4V4M6，左手較前無力",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "新的神經變化與不完整的用藥資料同時出現，先如何安排？",
        "rationale": "新惡化需要即時回應；抗凝藥種類、暴露時間及腎功能會影響逆轉評估，兩項工作應並行。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜抗凝相關腦出血緊急處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持停用抗凝並緊急評估逆轉、監測與團隊處理；不提供藥物劑量，實際選擇須依藥物、腎功能、院內可用資源及專科判斷。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "同步重新評估神經與 ABC，請團隊支援並核實藥名、最後用藥、腎功能與既有影像",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alternative1",
            "text": "先把整袋藥辨識完，再開始神經評估",
            "grade": "bad",
            "min": 4,
            "why": "用藥核對重要，但不宜延後對新缺損的床邊評估。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先只依交班寫的抗凝藥，套用固定逆轉方案",
            "grade": "ok",
            "min": 4,
            "why": "不同抗凝藥的處理不同，資料不足時需即時核實與專科協調，不能用同一方案概括。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "plan": {
        "ask": "家屬確認規律服用 apixaban，最後一劑今天早上；INR 接近正常。哪個判斷較適當？",
        "rationale": "INR 不能可靠量化 apixaban 的抗凝作用；本題已知腦出血且神經惡化，應緊急整合逆轉評估。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜抗凝相關腦出血緊急處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持停用抗凝並緊急評估逆轉、監測與團隊處理；不提供藥物劑量，實際選擇須依藥物、腎功能、院內可用資源及專科判斷。"
          },
          {
            "title": "Thrombosis Canada｜DOAC 凝血檢驗解讀",
            "url": "https://thrombosiscanada.ca/hcp/practice/clinical_guides?guideID=USEANDINTERPRETATIONOFLABORATO&language=en-ca",
            "scope": "正常 PT/INR 或 aPTT 不能可靠排除 apixaban 等藥物的殘餘抗凝作用；檢測可及性與校正方式依院內實驗室。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不能用正常 INR 排除藥效，立即由團隊評估停藥與逆轉策略",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "alternative1",
            "text": "INR 正常，先按沒有抗凝作用的腦出血處理",
            "grade": "bad",
            "min": 4,
            "why": "此藥的作用不能依正常 INR 排除，可能錯過相關處理。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "等特定藥物濃度回報，之後再聯絡處理團隊",
            "grade": "ok",
            "min": 4,
            "why": "相關檢驗可協助判斷，但不應成為延後緊急聯絡與處理評估的前提。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "follow": {
        "ask": "團隊已啟動處理，家屬問「有逆轉就不會再出血了吧？」如何回應？",
        "rationale": "逆轉是風險處理的一部分，不保證血腫停止進展；病程與監測仍須持續。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜抗凝相關腦出血緊急處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持停用抗凝並緊急評估逆轉、監測與團隊處理；不提供藥物劑量，實際選擇須依藥物、腎功能、院內可用資源及專科判斷。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "說明仍需追蹤神經與影像，交代處理時間、反應及下一次評估責任",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "handover",
            "state": "managed",
            "outcome": "team"
          },
          {
            "id": "alternative1",
            "text": "逆轉處理完成即可回到一般例行觀察頻率",
            "grade": "bad",
            "min": 4,
            "why": "觀察強度須依病情與團隊安排，不能只以完成一項處理決定。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先承諾出血會停止，再等下一張影像確認",
            "grade": "ok",
            "min": 4,
            "why": "目前資訊不足以保證結局，應清楚說明不確定性與後續安排。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      }
    },
    "results": {
      "team": "完成初步評估與團隊交接，診斷及後續處置仍持續"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「目前仍需共同評估，我已協助聯絡支援。」",
      "log": "需要重新檢視病況與計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "資深醫師與團隊接手。請回看條件與依據後重練；錯誤次數不代表真實病人的結局。"
    },
    "labs": {
      "rows": [
        [
          "檢查",
          "依題幹取得的結果",
          "—",
          "本案例不提供通用抽血套組"
        ]
      ],
      "note": "本案例採檢內容依題幹與團隊計畫；此處沒有其他可用結果，不可視為檢驗正常。"
    },
    "card": {
      "title": "抗凝藥吃了哪一種，現在差很多｜晨會帶走的事",
      "points": [
        "新惡化需要即時回應；抗凝藥種類、暴露時間及腎功能會影響逆轉評估，兩項工作應並行。",
        "INR 不能可靠量化 apixaban 的抗凝作用；本題已知腦出血且神經惡化，應緊急整合逆轉評估。",
        "逆轉是風險處理的一部分，不保證血腫停止進展；病程與監測仍須持續。"
      ]
    }
  },
  {
    "id": "pthunder",
    "bed": "04C",
    "nurse": "怡君",
    "name": "王女士",
    "who": "王女士 · 43 歲 · 急診留觀後神外會診",
    "short": "頭痛退了，陰性 CT 就能放心嗎",
    "baseline": "下午突然劇烈頭痛，短時間達最痛；約發作十小時後非增強 CT 未見出血。清醒無局部缺損，急診請神外評估後續路徑。",
    "support": "資深醫師：「先核對這床最關鍵的條件與資料缺口，再說目前疑慮、下一步和需要的支援。」",
    "examInspiration": "國考相關概念的原創臨床延伸，無對應已核實國考題號；本次依國際指引編寫，尚待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG228｜陰性 CT 後的 SAH 診斷路徑",
        "url": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations"
      }
    ],
    "call": "醫師，{bed} 止痛後比較好了，她想回家；CT 沒看到出血，但發作時間還沒整理。",
    "again": "醫師，{bed} 的狀況還沒有釐清，請到床邊一起評估。",
    "phone": "先依原交班觀察，晚點再評估",
    "callWhy": "這次有新的症狀或資料缺口，需要重新評估與確認計畫。",
    "intro": "怡君：「止痛後比較好了，她想回家；CT 沒看到出血，但發作時間還沒整理。」",
    "introLate": "怡君：「症狀持續，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合病史評估"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，頭痛較前減輕",
        "head": "需結合病史評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，頭痛較前減輕",
        "head": "需結合病史評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，頭痛較前減輕",
        "head": "症狀持續，待重新評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，頭痛較前減輕",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "此時哪組資訊最影響陰性 CT 的解讀？",
        "rationale": "陰性 CT 的意義受時間與判讀條件影響；本題 CT 在發作十小時後，不能直接套用早期檢查路徑。",
        "references": [
          {
            "title": "NICE NG228｜陰性 CT 後的 SAH 診斷路徑",
            "url": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations",
            "scope": "支持依發作至 CT 的時間與報告條件決定後續檢查；超過六小時陰性 CT 可考慮 LP，若採此路徑應至少距發作十二小時，須先確認適應症及安全性。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "核對發作至 CT 時間、報告與檢查條件，再整合頭痛特徵及神經檢查",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alternative1",
            "text": "以現在疼痛分數下降，判定不需要再排除 SAH",
            "grade": "bad",
            "min": 4,
            "why": "止痛反應不能作為排除危險病因的證據。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "無局部神經缺損，按一般偏頭痛辦出院",
            "grade": "ok",
            "min": 4,
            "why": "SAH 可在清醒且無局部缺損時出現；本題仍有雷擊樣起病。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "plan": {
        "ask": "十小時後 CT 陰性但臨床仍懷疑 SAH，下一步怎麼討論？",
        "rationale": "NICE 建議超過六小時 CT 陰性時考慮 LP；此時間是檢查解讀條件，不代表其間不用評估或監測。",
        "references": [
          {
            "title": "NICE NG228｜陰性 CT 後的 SAH 診斷路徑",
            "url": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations",
            "scope": "支持依發作至 CT 的時間與報告條件決定後續檢查；超過六小時陰性 CT 可考慮 LP，若採此路徑應至少距發作十二小時，須先確認適應症及安全性。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "與資深醫師討論進一步檢查，若採 LP 路徑則核對至少距發作十二小時與安全性",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "alternative1",
            "text": "十小時 CT 已陰性，直接用這張影像結束評估",
            "grade": "bad",
            "min": 4,
            "why": "本題不符合發作六小時內 CT 的路徑，仍應依疑慮考慮進一步檢查。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "不需檢查凝血與神經狀態，立刻安排 LP 即可",
            "grade": "ok",
            "min": 4,
            "why": "LP 須先確認安全性、時點與適應症；本題尚不能省略這些條件。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "follow": {
        "ask": "後續檢查仍在安排，病人再次要求離院，怎麼做？",
        "rationale": "應讓病人理解陰性 CT 的限制與替代方案；若仍拒絕，需依院內程序處理，不能把簽名視為風險消失。",
        "references": [
          {
            "title": "NICE NG228｜陰性 CT 後的 SAH 診斷路徑",
            "url": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations",
            "scope": "支持依發作至 CT 的時間與報告條件決定後續檢查；超過六小時陰性 CT 可考慮 LP，若採此路徑應至少距發作十二小時，須先確認適應症及安全性。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "說明尚未排除的風險與檢查取捨，評估決策能力並請資深醫師共同討論與紀錄",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "handover",
            "state": "managed",
            "outcome": "team"
          },
          {
            "id": "alternative1",
            "text": "讓她簽拒絕檢查單，無須再說明檢查限制",
            "grade": "bad",
            "min": 4,
            "why": "簽名不代替風險、替代方案與理解確認。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "直接告知一定是 SAH，以免她離院",
            "grade": "ok",
            "min": 4,
            "why": "臨床懷疑不等於確診，溝通需保留診斷不確定性。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      }
    },
    "results": {
      "team": "完成初步評估與團隊交接，診斷及後續處置仍持續"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「目前仍需共同評估，我已協助聯絡支援。」",
      "log": "需要重新檢視病況與計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "資深醫師與團隊接手。請回看條件與依據後重練；錯誤次數不代表真實病人的結局。"
    },
    "labs": {
      "rows": [
        [
          "檢查",
          "依題幹取得的結果",
          "—",
          "本案例不提供通用抽血套組"
        ]
      ],
      "note": "本案例採檢內容依題幹與團隊計畫；此處沒有其他可用結果，不可視為檢驗正常。"
    },
    "card": {
      "title": "頭痛退了，陰性 CT 就能放心嗎｜晨會帶走的事",
      "points": [
        "陰性 CT 的意義受時間與判讀條件影響；本題 CT 在發作十小時後，不能直接套用早期檢查路徑。",
        "NICE 建議超過六小時 CT 陰性時考慮 LP；此時間是檢查解讀條件，不代表其間不用評估或監測。",
        "應讓病人理解陰性 CT 的限制與替代方案；若仍拒絕，需依院內程序處理，不能把簽名視為風險消失。"
      ]
    }
  },
  {
    "id": "pshunt",
    "bed": "06B",
    "nurse": "怡君",
    "name": "張先生",
    "who": "張先生 · 58 歲 · VP shunt 置放後兩週",
    "short": "發燒加嗜睡，分流管也要算進去",
    "baseline": "近期接受分流手術；交班可正常對答，今日低度發燒，現出現頭痛與嗜睡。腹部傷口稍紅，尚未取得可靠培養。",
    "support": "資深醫師：「先核對這床最關鍵的條件與資料缺口，再說目前疑慮、下一步和需要的支援。」",
    "examInspiration": "國考相關概念的原創臨床延伸，無對應已核實國考題號；本次依國際指引編寫，尚待神外醫師審閱。",
    "sources": [
      {
        "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
        "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/"
      }
    ],
    "call": "醫師，{bed} 現在比較嗜睡，頭痛又發燒，傷口也有點紅。",
    "again": "醫師，{bed} 的狀況還沒有釐清，請到床邊一起評估。",
    "phone": "先依原交班觀察，晚點再評估",
    "callWhy": "這次有新的症狀或資料缺口，需要重新評估與確認計畫。",
    "intro": "怡君：「現在比較嗜睡，頭痛又發燒，傷口也有點紅。」",
    "introLate": "怡君：「症狀持續，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合病史評估"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "呼喚可醒，頭痛發燒",
        "head": "需結合病史評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "呼喚可醒，頭痛發燒",
        "head": "需結合病史評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "呼喚可醒，頭痛發燒",
        "head": "症狀持續，待重新評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "呼喚可醒，頭痛發燒",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "你要把哪個問題放進最初評估？",
        "rationale": "近期分流手術加發燒、頭痛與意識變化提高設備感染疑慮；感染與功能異常也可能並存。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持分流管感染的臨床懷疑、培養與設備相關處理；正常 CSF 數值不能可靠排除感染，設備處理由專科決定。台灣菌相與抗藥性須依院內資料。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "同步評估感染、分流功能與其他意識變化原因，查看神經及傷口並求援",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alternative1",
            "text": "先認定為傷口表淺感染，等退燒後再看神經狀態",
            "grade": "bad",
            "min": 4,
            "why": "表淺傷口表現不能充分解釋或排除顱內／設備相關問題。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先只查 shunt 阻塞，沒有頸部僵硬就不考慮感染",
            "grade": "ok",
            "min": 4,
            "why": "設備相關感染未必有典型腦膜刺激徵象，不宜據此排除。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "plan": {
        "ask": "先前一份 CSF 細胞數不高，曾先用抗生素；現在如何解讀？",
        "rationale": "IDSA 指出 CSF 常規數值可能不可靠，培養重要；先前抗菌治療也會影響陰性結果的解讀。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持分流管感染的臨床懷疑、培養與設備相關處理；正常 CSF 數值不能可靠排除感染，設備處理由專科決定。台灣菌相與抗藥性須依院內資料。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不能單靠正常細胞數或先前陰性結果排除，與團隊規劃合適採檢與培養",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "alternative1",
            "text": "細胞數不高，可先停止設備感染的評估",
            "grade": "bad",
            "min": 4,
            "why": "單一 CSF 數值不足以排除本題的感染疑慮。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "請未受訓人員先從裝置自行取樣，等結果再通知",
            "grade": "ok",
            "min": 4,
            "why": "設備採檢需依專科與院內無菌流程安排，不應自行操作或延後聯絡。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "follow": {
        "ask": "團隊高度懷疑設備感染，但培養尚未完成，如何接續？",
        "rationale": "設備相關感染的管理可能涉及設備移除／替代引流與抗菌治療；策略須由專科依個案決定，不只是等待退燒。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持分流管感染的臨床懷疑、培養與設備相關處理；正常 CSF 數值不能可靠排除感染，設備處理由專科決定。台灣菌相與抗藥性須依院內資料。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "依神外與感染團隊計畫協調抗菌治療、設備處理及後續培養追蹤",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "handover",
            "state": "managed",
            "outcome": "team"
          },
          {
            "id": "alternative1",
            "text": "先用退燒與觀察替代專科計畫，等菌名完整再討論",
            "grade": "bad",
            "min": 4,
            "why": "有意識變化且疑設備感染時，等待完整菌名不應延誤緊急處理評估。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "只要開始抗菌治療，便可假定設備不必再評估",
            "grade": "ok",
            "min": 4,
            "why": "設備是否需處理是獨立且重要的專科判斷，不能由已用藥推論。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      }
    },
    "results": {
      "team": "完成初步評估與團隊交接，診斷及後續處置仍持續"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「目前仍需共同評估，我已協助聯絡支援。」",
      "log": "需要重新檢視病況與計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "資深醫師與團隊接手。請回看條件與依據後重練；錯誤次數不代表真實病人的結局。"
    },
    "labs": {
      "rows": [
        [
          "檢查",
          "依題幹取得的結果",
          "—",
          "本案例不提供通用抽血套組"
        ]
      ],
      "note": "本案例採檢內容依題幹與團隊計畫；此處沒有其他可用結果，不可視為檢驗正常。"
    },
    "card": {
      "title": "發燒加嗜睡，分流管也要算進去｜晨會帶走的事",
      "points": [
        "近期分流手術加發燒、頭痛與意識變化提高設備感染疑慮；感染與功能異常也可能並存。",
        "IDSA 指出 CSF 常規數值可能不可靠，培養重要；先前抗菌治療也會影響陰性結果的解讀。",
        "設備相關感染的管理可能涉及設備移除／替代引流與抗菌治療；策略須由專科依個案決定，不只是等待退燒。"
      ]
    }
  },
  {
    "id": "pmscc",
    "bed": "06C",
    "nurse": "怡君",
    "name": "劉女士",
    "who": "劉女士 · 64 歲 · 乳癌病史，新背痛與步態改變",
    "short": "癌症病人的背痛，不只看疼痛分數",
    "baseline": "前一天仍能獨立行走；背痛數週、夜間較明顯，今晚雙腿無力且排尿困難。尚未取得脊椎 MRI。",
    "support": "資深醫師：「先核對這床最關鍵的條件與資料缺口，再說目前疑慮、下一步和需要的支援。」",
    "examInspiration": "國考相關概念的原創臨床延伸，無對應已核實國考題號；本次依國際指引編寫，尚待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG234｜轉移性脊髓壓迫辨識與 MRI",
        "url": "https://www.nice.org.uk/guidance/ng234/chapter/Recommendations"
      }
    ],
    "call": "醫師，{bed} 她說背痛好多天，今晚走不穩、尿也解不出來。",
    "again": "醫師，{bed} 的狀況還沒有釐清，請到床邊一起評估。",
    "phone": "先依原交班觀察，晚點再評估",
    "callWhy": "這次有新的症狀或資料缺口，需要重新評估與確認計畫。",
    "intro": "怡君：「她說背痛好多天，今晚走不穩、尿也解不出來。」",
    "introLate": "怡君：「症狀持續，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合病史評估"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙腿較前無力",
        "head": "需結合病史評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙腿較前無力",
        "head": "需結合病史評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙腿較前無力",
        "head": "症狀持續，待重新評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙腿較前無力",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "哪些資訊使這床不能只安排一般背痛追蹤？",
        "rationale": "這些是癌症患者的重要神經警訊；疼痛已數週不代表新出現的缺損也可等待。",
        "references": [
          {
            "title": "NICE NG234｜轉移性脊髓壓迫辨識與 MRI",
            "url": "https://www.nice.org.uk/guidance/ng234/chapter/Recommendations",
            "scope": "支持癌症合併新神經症狀按急症處理、疑似 MSCC 儘快安排 MRI（最遲二十四小時）；此為英國服務標準，並非可等待滿二十四小時的承諾。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "癌症病史合併新步態、肌力及膀胱改變，應按疑似脊髓／馬尾壓迫急症聯絡",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alternative1",
            "text": "背痛已數週，先依慢性疼痛安排門診影像",
            "grade": "bad",
            "min": 4,
            "why": "需以新神經變化重新判斷急迫性，不能只看疼痛病程長短。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先等導尿後走路改善，再決定是否聯絡",
            "grade": "ok",
            "min": 4,
            "why": "排尿處理可有需要，但不能代替神經急症的評估與通報。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "plan": {
        "ask": "MRI 資源正在協調，哪個計畫較符合疑似 MSCC？",
        "rationale": "NICE 對疑似 MSCC 要求 MRI 儘快且最遲二十四小時內；這是上限，對進行性惡化不表示可以等待。",
        "references": [
          {
            "title": "NICE NG234｜轉移性脊髓壓迫辨識與 MRI",
            "url": "https://www.nice.org.uk/guidance/ng234/chapter/Recommendations",
            "scope": "支持癌症合併新神經症狀按急症處理、疑似 MSCC 儘快安排 MRI（最遲二十四小時）；此為英國服務標準，並非可等待滿二十四小時的承諾。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即協調可及的緊急 MRI 與相關團隊，持續評估並確認安全搬動與轉送",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "alternative1",
            "text": "先安排一週內 MRI，符合癌症背痛的檢查時程",
            "grade": "bad",
            "min": 4,
            "why": "一週路徑適用沒有疑似壓迫的情況，本題已有新神經缺損。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先拍一般 X 光，沒有骨折便可取消 MRI",
            "grade": "ok",
            "min": 4,
            "why": "一般 X 光不能排除本題關心的脊髓／馬尾壓迫。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "follow": {
        "ask": "影像顯示胸椎轉移合併壓迫，接下來如何協調？",
        "rationale": "治療需整合壓迫程度、脊柱穩定性、適合手術與放療的條件及病人目標，不由單一癌症病史決定。",
        "references": [
          {
            "title": "NICE NG234｜轉移性脊髓壓迫辨識與 MRI",
            "url": "https://www.nice.org.uk/guidance/ng234/chapter/Recommendations",
            "scope": "支持癌症合併新神經症狀按急症處理、疑似 MSCC 儘快安排 MRI（最遲二十四小時）；此為英國服務標準，並非可等待滿二十四小時的承諾。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "整合神經變化、影像、穩定性與整體病況，請脊椎／腫瘤團隊立即評估治療",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "handover",
            "state": "managed",
            "outcome": "team"
          },
          {
            "id": "alternative1",
            "text": "有遠端轉移就直接認定不適合積極評估",
            "grade": "bad",
            "min": 4,
            "why": "轉移本身不足以決定所有處置，仍需個別化評估與討論。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先固定選手術或放療其中一種，其他資料之後再補",
            "grade": "ok",
            "min": 4,
            "why": "兩者取捨須由專科結合影像、病況與意願決定，不能用題目資訊直接一體適用。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      }
    },
    "results": {
      "team": "完成初步評估與團隊交接，診斷及後續處置仍持續"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「目前仍需共同評估，我已協助聯絡支援。」",
      "log": "需要重新檢視病況與計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "資深醫師與團隊接手。請回看條件與依據後重練；錯誤次數不代表真實病人的結局。"
    },
    "labs": {
      "rows": [
        [
          "檢查",
          "依題幹取得的結果",
          "—",
          "本案例不提供通用抽血套組"
        ]
      ],
      "note": "本案例採檢內容依題幹與團隊計畫；此處沒有其他可用結果，不可視為檢驗正常。"
    },
    "card": {
      "title": "癌症病人的背痛，不只看疼痛分數｜晨會帶走的事",
      "points": [
        "這些是癌症患者的重要神經警訊；疼痛已數週不代表新出現的缺損也可等待。",
        "NICE 對疑似 MSCC 要求 MRI 儘快且最遲二十四小時內；這是上限，對進行性惡化不表示可以等待。",
        "治療需整合壓迫程度、脊柱穩定性、適合手術與放療的條件及病人目標，不由單一癌症病史決定。"
      ]
    }
  },
  {
    "id": "pcord",
    "bed": "07B",
    "nurse": "怡君",
    "name": "趙先生",
    "who": "趙先生 · 71 歲 · 跌倒後頸痛與雙手無力",
    "short": "CT 沒骨折，手卻拿不住杯子",
    "baseline": "跌倒後 CT 未見急性骨折，原有頸椎退化。原可自行穿衣，現在雙手精細動作明顯變差；雙腿可動。",
    "support": "資深醫師：「先核對這床最關鍵的條件與資料缺口，再說目前疑慮、下一步和需要的支援。」",
    "examInspiration": "國考相關概念的原創臨床延伸，無對應已核實國考題號；本次依國際指引編寫，尚待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG41 §1.5.7、1.6.1｜脊髓損傷影像與轉介",
        "url": "https://www.nice.org.uk/guidance/ng41/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 影像說沒骨折，但他雙手握力變差，杯子一直掉。",
    "again": "醫師，{bed} 的狀況還沒有釐清，請到床邊一起評估。",
    "phone": "先依原交班觀察，晚點再評估",
    "callWhy": "這次有新的症狀或資料缺口，需要重新評估與確認計畫。",
    "intro": "怡君：「影像說沒骨折，但他雙手握力變差，杯子一直掉。」",
    "introLate": "怡君：「症狀持續，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合病史評估"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙手新無力",
        "head": "需結合病史評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙手新無力",
        "head": "需結合病史評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙手新無力",
        "head": "症狀持續，待重新評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒，雙手新無力",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "CT 無骨折，但有新神經異常，怎麼解讀？",
        "rationale": "CT 對骨性結構的結果不能取代脊髓評估；神經異常與影像不一致本身需要進一步釐清。",
        "references": [
          {
            "title": "NICE NG41 §1.5.7、1.6.1｜脊髓損傷影像與轉介",
            "url": "https://www.nice.org.uk/guidance/ng41/chapter/recommendations",
            "scope": "支持疑似脊髓損傷神經異常時 CT 後做 MRI，即使 CT 未見異常；保護脊柱與及時專科聯絡。未涵蓋本題所有鑑別或個別手術策略。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不能用無骨折排除脊髓損傷，保護脊柱並完整評估神經與求援",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alternative1",
            "text": "沒有骨折，可先解除所有保護再觀察握力",
            "grade": "bad",
            "min": 4,
            "why": "尚有疑似脊髓損傷的神經異常，保護措施需由團隊依風險評估。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "雙腿可動，先當作手腕周邊損傷結案",
            "grade": "ok",
            "min": 4,
            "why": "腿能動不足以排除頸髓病變；仍須做完整定位與鑑別。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "plan": {
        "ask": "要如何規劃後續影像？",
        "rationale": "NICE NG41 支持可能源自脊髓損傷的神經異常在 CT 後做 MRI，即使 CT 未顯示異常。",
        "references": [
          {
            "title": "NICE NG41 §1.5.7、1.6.1｜脊髓損傷影像與轉介",
            "url": "https://www.nice.org.uk/guidance/ng41/chapter/recommendations",
            "scope": "支持疑似脊髓損傷神經異常時 CT 後做 MRI，即使 CT 未見異常；保護脊柱與及時專科聯絡。未涵蓋本題所有鑑別或個別手術策略。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "就可能脊髓損傷安排 CT 後 MRI，並立即與脊椎／神外團隊討論",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "alternative1",
            "text": "再做一次相同 CT，仍無骨折就不必 MRI",
            "grade": "bad",
            "min": 4,
            "why": "本題尚待釐清脊髓與軟組織問題，重複 CT 不一定回答這個問題。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "症狀若部分改善，即取消後續脊髓評估",
            "grade": "ok",
            "min": 4,
            "why": "部分改善不等於已排除損傷，須整合趨勢、定位與專科評估。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "follow": {
        "ask": "等待 MRI／轉送期間最適合交代什麼？",
        "rationale": "轉送需要可比較的神經基準、安全措施與清楚承接；不以尚未有影像診斷為由省略記錄。",
        "references": [
          {
            "title": "NICE NG41 §1.5.7、1.6.1｜脊髓損傷影像與轉介",
            "url": "https://www.nice.org.uk/guidance/ng41/chapter/recommendations",
            "scope": "支持疑似脊髓損傷神經異常時 CT 後做 MRI，即使 CT 未見異常；保護脊柱與及時專科聯絡。未涵蓋本題所有鑑別或個別手術策略。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "記錄各肢肌力感覺與變化、保護措施、監測及接收責任，明確約定再評估",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "handover",
            "state": "managed",
            "outcome": "team"
          },
          {
            "id": "alternative1",
            "text": "只交班「疑似頸髓損傷」，詳細神經檢查由下一站做",
            "grade": "bad",
            "min": 4,
            "why": "缺乏轉送前基準會使接收團隊難以辨認進一步惡化。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "鼓勵先活動頸部測試，若可忍痛再自行走到檢查室",
            "grade": "ok",
            "min": 4,
            "why": "疑似損傷未釐清前，搬動與活動須依團隊安全計畫，不應用痛覺耐受取代。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      }
    },
    "results": {
      "team": "完成初步評估與團隊交接，診斷及後續處置仍持續"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「目前仍需共同評估，我已協助聯絡支援。」",
      "log": "需要重新檢視病況與計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "資深醫師與團隊接手。請回看條件與依據後重練；錯誤次數不代表真實病人的結局。"
    },
    "labs": {
      "rows": [
        [
          "檢查",
          "依題幹取得的結果",
          "—",
          "本案例不提供通用抽血套組"
        ]
      ],
      "note": "本案例採檢內容依題幹與團隊計畫；此處沒有其他可用結果，不可視為檢驗正常。"
    },
    "card": {
      "title": "CT 沒骨折，手卻拿不住杯子｜晨會帶走的事",
      "points": [
        "CT 對骨性結構的結果不能取代脊髓評估；神經異常與影像不一致本身需要進一步釐清。",
        "NICE NG41 支持可能源自脊髓損傷的神經異常在 CT 後做 MRI，即使 CT 未顯示異常。",
        "轉送需要可比較的神經基準、安全措施與清楚承接；不以尚未有影像診斷為由省略記錄。"
      ]
    }
  },
  {
    "id": "pcdi",
    "bed": "07C",
    "nurse": "怡君",
    "name": "許女士",
    "who": "許女士 · 52 歲 · 已知中樞性尿崩症，因舊腦傷後眩暈住院",
    "short": "熟悉的藥漏了，整晚一直跑廁所",
    "baseline": "多年前腦傷後確診 CDI，長期使用 desmopressin；並非新近腦下垂體手術。轉病房後用藥尚未核對，飲水受眩暈與需協助下床影響。",
    "support": "資深醫師：「先核對這床最關鍵的條件與資料缺口，再說目前疑慮、下一步和需要的支援。」",
    "examInspiration": "國考相關概念的原創臨床延伸，無對應已核實國考題號；本次依國際指引編寫，尚待神外醫師審閱。",
    "sources": [
      {
        "title": "Society for Endocrinology 2018｜住院已知中樞性尿崩症管理",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/"
      }
    ],
    "call": "醫師，{bed} 她尿很多、一直口渴，平常那個藥好像漏在轉床醫囑裡。",
    "again": "醫師，{bed} 的狀況還沒有釐清，請到床邊一起評估。",
    "phone": "先依原交班觀察，晚點再評估",
    "callWhy": "這次有新的症狀或資料缺口，需要重新評估與確認計畫。",
    "intro": "怡君：「她尿很多、一直口渴，平常那個藥好像漏在轉床醫囑裡。」",
    "introLate": "怡君：「症狀持續，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合病史評估"
    ],
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒口渴，頭暈需協助",
        "head": "需結合病史評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒口渴，頭暈需協助",
        "head": "需結合病史評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒口渴，頭暈需協助",
        "head": "症狀持續，待重新評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "清醒口渴，頭暈需協助",
        "head": "團隊接手",
        "calm": false
      }
    },
    "steps": {
      "first": {
        "ask": "這時最需要一起核對哪些資料？",
        "rationale": "已知 CDI 的水分與用藥取得會影響安全；不能只記錄尿多而忽略缺水與漏藥風險。",
        "references": [
          {
            "title": "Society for Endocrinology 2018｜住院已知中樞性尿崩症管理",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/",
            "scope": "限已知 CDI 住院患者的用藥、水分、容量與血鈉監測原則；不涵蓋初次診斷、腦下垂體術後圍術期管理或孕期，不提供補液速度與藥物劑量。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "確認藥物是否漏用、飲水可及性、輸入輸出、容量狀態與血鈉趨勢，聯絡專科",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alternative1",
            "text": "先限制飲水，以減少夜間尿量與跌倒風險",
            "grade": "bad",
            "min": 4,
            "why": "已知 CDI 又可能漏藥時，限制飲水可能加重缺水，需先評估容量與血鈉。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "先依焦慮引起頻尿處理，等白班核對藥物",
            "grade": "ok",
            "min": 4,
            "why": "病史與可能漏藥已提供具體線索，不宜先用焦慮解釋而延後評估。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "plan": {
        "ask": "血鈉較入院上升，尿量持續多，檢查提示缺水。下一步？",
        "rationale": "失代償 CDI 需要評估容量、血鈉與補水／用藥順序；本題不提供固定補液速度或劑量。",
        "references": [
          {
            "title": "Society for Endocrinology 2018｜住院已知中樞性尿崩症管理",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/",
            "scope": "限已知 CDI 住院患者的用藥、水分、容量與血鈉監測原則；不涵蓋初次診斷、腦下垂體術後圍術期管理或孕期，不提供補液速度與藥物劑量。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請內分泌與照護團隊訂個別補液／用藥及密切監測計畫，必要時升級照護",
            "grade": "best",
            "min": 3,
            "next": "follow",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "escalation",
            "state": "managed"
          },
          {
            "id": "alternative1",
            "text": "直接把整天缺的水一次補完，之後隔天再抽血",
            "grade": "bad",
            "min": 4,
            "why": "矯正須受監測與個別化計畫引導，不能一次補完後延後觀察。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "只補回平常藥物，水分與血鈉等尿量下降再追",
            "grade": "ok",
            "min": 4,
            "why": "藥物不能代替容量與血鈉的同時評估，合併補液後也需要監測。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      },
      "follow": {
        "ask": "病況已交給團隊，如何避免下一次轉床再漏接？",
        "rationale": "院內轉床要讓藥物、飲水與監測責任接續；本題的安全重點是已知疾病照護不中斷。",
        "references": [
          {
            "title": "Society for Endocrinology 2018｜住院已知中樞性尿崩症管理",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/",
            "scope": "限已知 CDI 住院患者的用藥、水分、容量與血鈉監測原則；不涵蓋初次診斷、腦下垂體術後圍術期管理或孕期，不提供補液速度與藥物劑量。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "交代 CDI、藥物時程、飲水協助、輸入輸出與驗鈉計畫並確認接收者",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你與團隊確認了這一步的重點，繼續追蹤病況。",
            "skill": "handover",
            "state": "managed",
            "outcome": "team"
          },
          {
            "id": "alternative1",
            "text": "只交班血鈉數字，等再高一點才補充 CDI 病史",
            "grade": "bad",
            "min": 4,
            "why": "當下數字不能取代病史、趨勢與預防漏接的照護安排。",
            "say": "先重新核對本情境的條件。"
          },
          {
            "id": "alternative2",
            "text": "尿量暫時下降就取消後續血鈉監測",
            "grade": "ok",
            "min": 4,
            "why": "處理後仍可能有水鈉變動，監測需依反應與專科計畫調整。",
            "say": "團隊提醒你確認這個取捨。"
          }
        ]
      }
    },
    "results": {
      "team": "完成初步評估與團隊交接，診斷及後續處置仍持續"
    },
    "warn": {
      "state": "worse",
      "line": "護理師：「目前仍需共同評估，我已協助聯絡支援。」",
      "log": "需要重新檢視病況與計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "資深醫師與團隊接手。請回看條件與依據後重練；錯誤次數不代表真實病人的結局。"
    },
    "labs": {
      "rows": [
        [
          "檢查",
          "依題幹取得的結果",
          "—",
          "本案例不提供通用抽血套組"
        ]
      ],
      "note": "本案例採檢內容依題幹與團隊計畫；此處沒有其他可用結果，不可視為檢驗正常。"
    },
    "card": {
      "title": "熟悉的藥漏了，整晚一直跑廁所｜晨會帶走的事",
      "points": [
        "已知 CDI 的水分與用藥取得會影響安全；不能只記錄尿多而忽略缺水與漏藥風險。",
        "失代償 CDI 需要評估容量、血鈉與補水／用藥順序；本題不提供固定補液速度或劑量。",
        "院內轉床要讓藥物、飲水與監測責任接續；本題的安全重點是已知疾病照護不中斷。"
      ]
    }
  },
  {
    "id": "b13",
    "bed": "04A",
    "nurse": "怡君",
    "name": "王先生",
    "short": "跌倒是上個月，現在走路越來越慢",
    "who": "78 歲 · 跌倒是上個月，現在走路越來越慢",
    "baseline": "78 歲，輕微跌倒數週後逐漸步態不穩，家屬說今天對答變慢；無已知基準影像。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG232｜頭傷觀察、影像與出院",
        "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 近一週像失智加重，今晚有一側手比較不靈活。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「近一週像失智加重，今晚有一側手比較不靈活。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "病程數週且今晚出現局部變化，怎麼安排？",
        "rationale": "慢性病程不排除顱內病灶，新的局部缺損使本次評估更急迫。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "重新評估 ABC、血糖與神經基準，緊急影像及神外討論",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先以退化性失智安排門診",
            "grade": "bad",
            "min": 4,
            "why": "進行性病程加新局部異常不宜只歸因失智。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "等家屬找出確切跌倒日期再安排影像",
            "grade": "ok",
            "min": 3,
            "why": "時間核對可並行，不應阻礙新缺損的處理。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "CT 顯示慢性硬膜下積液樣血腫並有占位變化，團隊接手。如何交代？",
        "rationale": "影像須和症狀、功能及治療風險整合，不由「慢性」兩字推定安全。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "提供功能基準、惡化時間、用藥與影像，個別評估處置及追蹤",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "名稱是慢性，當作穩定舊病灶",
            "grade": "bad",
            "min": 4,
            "why": "慢性描述病程，不能代替當下嚴重度。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只看年紀決定不再評估",
            "grade": "ok",
            "min": 3,
            "why": "處置取捨需個別整合病況與意願，年齡不是唯一判準。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "跌倒是上個月，現在走路越來越慢｜復盤重點",
      "points": [
        "慢性病程不排除顱內病灶，新的局部缺損使本次評估更急迫。",
        "影像須和症狀、功能及治療風險整合，不由「慢性」兩字推定安全。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b14",
    "bed": "04B",
    "nurse": "小雯",
    "name": "林女士",
    "short": "聞得到酒味，也要解釋 GCS 下降",
    "who": "32 歲 · 聞得到酒味，也要解釋 GCS 下降",
    "baseline": "32 歲，飲酒後摔車，交班可對答；現在需要持續刺激才睜眼，未取得後續 CT。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG232｜頭傷觀察、影像與出院",
        "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 大家說他只是喝醉，但現在叫得比交班時更用力。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「大家說他只是喝醉，但現在叫得比交班時更用力。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "最合適的第一個判斷？",
        "rationale": "醉酒可影響檢查，但不能抵銷頭傷後新惡化的警訊。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不能用酒醉解釋新意識下降，立即重評 ABC、血糖、神經與影像需求",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "等酒退再做可靠的神經檢查",
            "grade": "bad",
            "min": 4,
            "why": "等待可能漏掉正在進展的顱內問題。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "先給鎮靜讓他配合檢查",
            "grade": "ok",
            "min": 3,
            "why": "未先評估意識下降原因時，鎮靜可能增加風險並妨礙觀察。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "影像尚在排程，哪一項最值得交接？",
        "rationale": "持續資料可幫助團隊分辨趨勢與藥物影響；影像未完成不代表可停止床邊觀察。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "前後 GCS 分項與瞳孔、用藥時間、監測及誰追影像",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只寫醉酒待醒",
            "grade": "bad",
            "min": 4,
            "why": "此標籤會掩蓋已觀察到的神經變化。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "等報告出來再啟動任何支援",
            "grade": "ok",
            "min": 3,
            "why": "支援與監測應和影像安排並行。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "聞得到酒味，也要解釋 GCS 下降｜復盤重點",
      "points": [
        "醉酒可影響檢查，但不能抵銷頭傷後新惡化的警訊。",
        "持續資料可幫助團隊分辨趨勢與藥物影響；影像未完成不代表可停止床邊觀察。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b15",
    "bed": "04C",
    "nurse": "佳穎",
    "name": "陳先生",
    "short": "頭部 CT 正常，但今晚沒有人陪",
    "who": "67 歲 · 頭部 CT 正常，但今晚沒有人陪",
    "baseline": "67 歲，頭傷觀察後 GCS15、CT 未見急性病灶，獨居且無可聯絡照顧者。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG232｜頭傷觀察、影像與出院",
        "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 他急著回家，沒有交通安排，也沒人能今晚觀察。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他急著回家，沒有交通安排，也沒人能今晚觀察。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "能否只依正常 CT 完成出院？",
        "rationale": "出院安全包含臨床狀態與返家支持，不只是一張影像。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "再確認症狀、功能與居家監督條件，和團隊討論安全去處",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "影像正常即可，不必問照顧者",
            "grade": "bad",
            "min": 4,
            "why": "正常影像不會自動解決觀察與求助問題。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "一律認為獨居必須永久住院",
            "grade": "ok",
            "min": 3,
            "why": "需個別規劃可行支持，不能以獨居一項作永久安排。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊協調替代照護後，該如何收尾？",
        "rationale": "可執行的返家計畫與理解確認是安全出院的一部分。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "確認書面警訊、理解能力、聯絡方法與接續觀察責任",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只給制式衛教單，不確認能否閱讀",
            "grade": "bad",
            "min": 4,
            "why": "資訊有交付不等於被理解與可執行。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "請他明天有事再自行回來即可",
            "grade": "ok",
            "min": 3,
            "why": "未交代哪些變化需立即求助，安全網不足。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "頭部 CT 正常，但今晚沒有人陪｜復盤重點",
      "points": [
        "出院安全包含臨床狀態與返家支持，不只是一張影像。",
        "可執行的返家計畫與理解確認是安全出院的一部分。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b16",
    "bed": "06A",
    "nurse": "怡君",
    "name": "黃女士",
    "short": "頭傷後鼻子流透明水",
    "who": "45 歲 · 頭傷後鼻子流透明水",
    "baseline": "45 歲，撞擊頭部後有持續單側清澈鼻液與新頭痛，尚未排除顱底損傷。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG232｜頭傷觀察、影像與出院",
        "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations"
      },
      {
        "title": "AAST Critical Care Committee 2024｜外傷抗菌預防共識",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11149135/"
      }
    ],
    "call": "醫師，{bed} 他以為是過敏，衛生紙已經濕了好幾張。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他以為是過敏，衛生紙已經濕了好幾張。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "要優先做什麼？",
        "rationale": "鼻液本身不能確診，但外傷背景使顱底損傷成為需釐清的可能。",
        "references": [
          {
            "title": "NICE NG232｜頭傷觀察、影像與出院",
            "url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
            "scope": "支持頭傷的風險辨識、神經變化再評估、神外討論及安全出院條件；不是術後專科處置指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "結合外傷機轉、神經與感染徵象評估，疑 CSF 漏／顱底損傷時聯絡專科與影像",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "用過敏藥反應作為排除依據",
            "grade": "bad",
            "min": 4,
            "why": "症狀改善或不改善都不足以排除顱底問題。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只憑液體外觀直接宣布 CSF 漏確診",
            "grade": "ok",
            "min": 3,
            "why": "確診需適當檢查，外觀不夠。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "家屬要求「先預防性吃抗生素」，你如何回覆？",
        "rationale": "處理重點是損傷與漏液評估；抗菌藥需有適應症，不代替神外處理。",
        "references": [
          {
            "title": "AAST Critical Care Committee 2024｜外傷抗菌預防共識",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11149135/",
            "scope": "支持不僅因外傷後 CSF 漏常規使用預防抗菌藥；有感染或其他適應症需另處理。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不只因疑似漏液就自動開預防藥，請團隊確認是否感染及其他適應症",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "直接開藥就可省略影像與追蹤",
            "grade": "bad",
            "min": 4,
            "why": "抗菌藥不能處理所有外傷或漏液問題。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "沒有發燒就認定漏液也不需追蹤",
            "grade": "ok",
            "min": 3,
            "why": "感染徵象陰性不能排除結構性損傷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "頭傷後鼻子流透明水｜復盤重點",
      "points": [
        "鼻液本身不能確診，但外傷背景使顱底損傷成為需釐清的可能。",
        "處理重點是損傷與漏液評估；抗菌藥需有適應症，不代替神外處理。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b17",
    "bed": "06B",
    "nurse": "小雯",
    "name": "王先生",
    "short": "小腦出血，現在連坐都坐不穩",
    "who": "61 歲 · 小腦出血，現在連坐都坐不穩",
    "baseline": "61 歲，小腦出血觀察中；交班清醒，現在頭痛嘔吐增加且意識變慢，影像待重評。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Canadian Stroke Best Practices｜腦出血急性處理",
        "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage"
      }
    ],
    "call": "醫師，{bed} 他剛吐完，回答也越來越慢。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他剛吐完，回答也越來越慢。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "先安排哪一組行動？",
        "rationale": "後顱窩病灶合併新惡化需注意腦幹與水腦等問題，不能只看肢體肌力。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜腦出血急性處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持急性腦出血影像、監測、抗凝風險與專科評估；本題不指定逆轉藥物、手術或血壓目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "重新評估氣道及神經，立即求援並協調緊急影像與合適監測",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "手腳還能動，先等止吐有效",
            "grade": "bad",
            "min": 4,
            "why": "四肢能動不能排除後顱窩急症。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "先讓他走到廁所測平衡再決定",
            "grade": "ok",
            "min": 3,
            "why": "症狀已惡化，活動測試不能取代緊急評估且可能增加風險。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "影像顯示腦室擴大與後顱窩占位，下一步？",
        "rationale": "水腦與後顱窩占位需整體專科決策，不由值班者依單一線索安排固定操作。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜腦出血急性處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持急性腦出血影像、監測、抗凝風險與專科評估；本題不指定逆轉藥物、手術或血壓目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即由神外／加護團隊整合處置與轉送，不單獨選一項措施當完整治療",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "先等常規晨會再討論",
            "grade": "bad",
            "min": 4,
            "why": "已有意識惡化與影像異常，不宜等例行討論。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只處理嘔吐，等意識恢復後再轉送",
            "grade": "ok",
            "min": 3,
            "why": "症狀控制不等於解除目前威脅。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "小腦出血，現在連坐都坐不穩｜復盤重點",
      "points": [
        "後顱窩病灶合併新惡化需注意腦幹與水腦等問題，不能只看肢體肌力。",
        "水腦與後顱窩占位需整體專科決策，不由值班者依單一線索安排固定操作。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b18",
    "bed": "06C",
    "nurse": "佳穎",
    "name": "林女士",
    "short": "右手無力，同時血糖偏低",
    "who": "54 歲 · 右手無力，同時血糖偏低",
    "baseline": "54 歲，神外病房住院中，突發右手無力與冒汗；床邊血糖明顯偏低。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG128｜急性中風辨識與初期處理",
        "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 他沒吃晚餐，現在右手握不住，血糖機也顯示很低。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他沒吃晚餐，現在右手握不住，血糖機也顯示很低。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "如何安排低血糖與中風評估？",
        "rationale": "低血糖可模仿神經事件，也可能與其他病因並存；需及時處理並再評估。",
        "references": [
          {
            "title": "NICE NG128｜急性中風辨識與初期處理",
            "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations",
            "scope": "支持新神經缺損快速評估、血糖、影像及吞嚥安全；術後再灌流資格須專科個別判斷，不能直接套用一般路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "按急症流程處理低血糖，同步確認發作時間並評估新缺損",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "血糖低就確定不是中風",
            "grade": "bad",
            "min": 4,
            "why": "一個可治療因素不能自動排除所有並存病因。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "為免影響診斷，先不處理血糖",
            "grade": "ok",
            "min": 3,
            "why": "低血糖本身需立即按流程處理。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "血糖回升後單側無力仍在，下一步？",
        "rationale": "持續局部缺損需要繼續釐清，不能停在原先解釋。",
        "references": [
          {
            "title": "NICE NG128｜急性中風辨識與初期處理",
            "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations",
            "scope": "支持新神經缺損快速評估、血糖、影像及吞嚥安全；術後再灌流資格須專科個別判斷，不能直接套用一般路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "重新記錄神經狀態並立即啟動中風／神外影像與團隊評估",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "等到隔天完全進食再判斷",
            "grade": "bad",
            "min": 4,
            "why": "目前新缺損仍有時間敏感性。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "反覆補糖直到肌力回來",
            "grade": "ok",
            "min": 3,
            "why": "血糖已改善仍無力，不能只依肌力反應重複同一處理。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "右手無力，同時血糖偏低｜復盤重點",
      "points": [
        "低血糖可模仿神經事件，也可能與其他病因並存；需及時處理並再評估。",
        "持續局部缺損需要繼續釐清，不能停在原先解釋。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b19",
    "bed": "07A",
    "nurse": "怡君",
    "name": "陳先生",
    "short": "開顱後說不出句子",
    "who": "50 歲 · 開顱後說不出句子",
    "baseline": "50 歲，腫瘤手術後原可流利對答，現在清醒但表達困難；沒有抽搐目擊。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE CG50｜成人住院病況惡化",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 她聽得懂，但一句話講不完整，跟回房時不同。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「她聽得懂，但一句話講不完整，跟回房時不同。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "最需要補哪組資料？",
        "rationale": "新語言缺損可能涉及出血、缺血、發作等原因；須以變化為主軸評估。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "確認最後正常時間、語言與其他神經缺損、血糖及用藥，立即通知手術團隊",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先以緊張不想說話觀察",
            "grade": "bad",
            "min": 4,
            "why": "新的功能變化不能只憑心理解釋。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只測總 GCS，分數尚高就不需通報",
            "grade": "ok",
            "min": 3,
            "why": "總分不足以描述局部語言異常。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "CT 暫未解釋症狀，現在怎麼接續？",
        "rationale": "初步 CT 未解釋症狀不是診斷終點；進一步策略依手術與臨床條件決定。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "維持監測，與團隊討論缺血及發作等鑑別與進一步檢查",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "CT 沒出血就讓她先睡",
            "grade": "bad",
            "min": 4,
            "why": "沒有出血不代表沒有其他神經病因。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "直接保證只是暫時術後反應",
            "grade": "ok",
            "min": 3,
            "why": "目前不能根據陰性影像保證恢復。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "開顱後說不出句子｜復盤重點",
      "points": [
        "新語言缺損可能涉及出血、缺血、發作等原因；須以變化為主軸評估。",
        "初步 CT 未解釋症狀不是診斷終點；進一步策略依手術與臨床條件決定。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b20",
    "bed": "07B",
    "nurse": "小雯",
    "name": "黃女士",
    "short": "止痛後睡沉，呼吸也慢了",
    "who": "59 歲 · 止痛後睡沉，呼吸也慢了",
    "baseline": "59 歲，術後接受 opioid 止痛，現在呼吸次數下降、嗜睡；需同時考慮藥物與顱內病因。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Neurocritical Care Society｜ENLS 神經急症與氣道資源",
        "url": "https://www.neurocriticalcare.org/NCS-Learning-Center/ENLS/Protocols"
      }
    ],
    "call": "醫師，{bed} 剛用過止痛藥，現在很難叫醒，呼吸只有每分鐘八次。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「剛用過止痛藥，現在很難叫醒，呼吸只有每分鐘八次。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "最先處理哪一件事？",
        "rationale": "低通氣是即時威脅；即使可能為藥物影響，也需要支援與再評估。",
        "references": [
          {
            "title": "Neurocritical Care Society｜ENLS 神經急症與氣道資源",
            "url": "https://www.neurocriticalcare.org/NCS-Learning-Center/ENLS/Protocols",
            "scope": "支持神經急症初期 ABC 與團隊支援原則；未將本遊戲變成插管或侵入操作教學；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即評估並支持氣道與通氣、求援，同步核對藥物與神經狀態",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先等 CT，再決定是否協助呼吸",
            "grade": "bad",
            "min": 4,
            "why": "影像不應延誤氣道與通氣處理。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "血氧補上後數字回升，就不再評估通氣",
            "grade": "ok",
            "min": 3,
            "why": "補氧可改善數字，仍不能保證通氣足夠。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊處理後呼吸改善，但意識仍未回基準，如何接續？",
        "rationale": "初步反應有幫助，但未恢復基準仍須釐清且注意再度惡化。",
        "references": [
          {
            "title": "Neurocritical Care Society｜ENLS 神經急症與氣道資源",
            "url": "https://www.neurocriticalcare.org/NCS-Learning-Center/ENLS/Protocols",
            "scope": "支持神經急症初期 ABC 與團隊支援原則；未將本遊戲變成插管或侵入操作教學；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "繼續追蹤呼吸與神經，評估殘餘藥效及其他病因，不以一次反應結案",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "既然對藥物處理有反應，就取消神經評估",
            "grade": "bad",
            "min": 4,
            "why": "藥物因素可與其他病因並存。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "立刻追加鎮靜以利休息",
            "grade": "ok",
            "min": 3,
            "why": "尚有意識與呼吸問題，鎮靜需慎重專科評估與監測。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "止痛後睡沉，呼吸也慢了｜復盤重點",
      "points": [
        "低通氣是即時威脅；即使可能為藥物影響，也需要支援與再評估。",
        "初步反應有幫助，但未恢復基準仍須釐清且注意再度惡化。"
      ]
    },
    "states": {
      "start": {
        "hr": 74,
        "bp": [
          136,
          82
        ],
        "spo2": 90,
        "mind": "嗜睡，呼吸每分鐘八次",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 74,
        "bp": [
          136,
          82
        ],
        "spo2": 90,
        "mind": "嗜睡，呼吸每分鐘八次",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 74,
        "bp": [
          136,
          82
        ],
        "spo2": 90,
        "mind": "嗜睡，呼吸每分鐘八次",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 74,
        "bp": [
          136,
          82
        ],
        "spo2": 90,
        "mind": "嗜睡，呼吸每分鐘八次",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b21",
    "bed": "07C",
    "nurse": "佳穎",
    "name": "王先生",
    "short": "突然頭痛，眼睛也看不清楚",
    "who": "46 歲 · 突然頭痛，眼睛也看不清楚",
    "baseline": "46 歲，已知腦下垂體大腺瘤，突發頭痛與視力下降，噁心且站起時頭暈。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Endocrine Society｜Hypopituitarism 2016",
        "url": "https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism"
      }
    ],
    "call": "醫師，{bed} 她說看到的範圍變小，今天頭痛跟以往不同。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「她說看到的範圍變小，今天頭痛跟以往不同。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "目前最需要合併考慮？",
        "rationale": "病史加新視覺與全身變化需考慮 apoplexy 等急症與內分泌風險，不能只控制頭痛。",
        "references": [
          {
            "title": "Endocrine Society｜Hypopituitarism 2016",
            "url": "https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism",
            "scope": "支持腦下垂體功能不足、手術相關內分泌評估與 apoplexy 後監測；不教荷爾蒙劑量或術式選擇；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "緊急評估視力視野、眼球運動、神經及循環，通知神外與內分泌",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只量疼痛分數，止痛後門診追蹤",
            "grade": "bad",
            "min": 4,
            "why": "新視覺異常是不能忽略的功能改變。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "視野檢查不完整就先不通知團隊",
            "grade": "ok",
            "min": 3,
            "why": "已有重要疑慮可先求援，完整評估可並行。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊懷疑 apoplexy，影像與荷爾蒙檢查在安排，現在怎麼做？",
        "rationale": "視覺、神經與內分泌功能需一起處理，檢查與支持安排不互相取代。",
        "references": [
          {
            "title": "Endocrine Society｜Hypopituitarism 2016",
            "url": "https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism",
            "scope": "支持腦下垂體功能不足、手術相關內分泌評估與 apoplexy 後監測；不教荷爾蒙劑量或術式選擇；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "依團隊計畫監測循環與視覺變化，確認緊急荷爾蒙支持需求及專科承接",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "等所有荷爾蒙結果才做循環評估",
            "grade": "bad",
            "min": 4,
            "why": "臨床不穩定不能等完整檢驗才回應。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "所有患者一律由 R2 決定同一手術方案",
            "grade": "ok",
            "min": 3,
            "why": "治療取捨須結合視覺、神經、影像與病況，由專科判斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "突然頭痛，眼睛也看不清楚｜復盤重點",
      "points": [
        "病史加新視覺與全身變化需考慮 apoplexy 等急症與內分泌風險，不能只控制頭痛。",
        "視覺、神經與內分泌功能需一起處理，檢查與支持安排不互相取代。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b22",
    "bed": "08B",
    "nurse": "怡君",
    "name": "林女士",
    "short": "腦下垂體術後幾天，今天反胃又頭昏",
    "who": "48 歲 · 腦下垂體術後幾天，今天反胃又頭昏",
    "baseline": "48 歲，經蝶竇手術後第七天回院，噁心、頭痛、嗜睡；抽血顯示新低血鈉。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Society for Endocrinology｜症狀性低血鈉急症 2022",
        "url": "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf"
      }
    ],
    "call": "醫師，{bed} 她以為出院後只是累，但今天一直想吐。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「她以為出院後只是累，但今天一直想吐。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "第一步怎麼整合？",
        "rationale": "症狀性低鈉可能需要緊急處理，術後病因仍需鑑別，不能只看單次數字。",
        "references": [
          {
            "title": "Society for Endocrinology｜症狀性低血鈉急症 2022",
            "url": "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf",
            "scope": "支持症狀性低鈉緊急評估、受監測的治療及避免矯正過快；病因分類須另整合容量、滲透壓與用藥，不提供矯正速度或劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估症狀嚴重度與神經、容量、用藥及血鈉趨勢，立即找手術與內分泌團隊",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先把低鈉一律當 SIADH 限水",
            "grade": "bad",
            "min": 4,
            "why": "病因與容量未確認，不能將所有術後低鈉套用同一方案。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "鈉還沒降到某個自訂門檻就等明早",
            "grade": "ok",
            "min": 3,
            "why": "嚴重度需同時考慮症狀與趨勢，不能只用單一數字延後。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊開始受監測的處理，後續最重要？",
        "rationale": "低鈉處理需要動態監測，症狀改善並不代表可取消觀察。",
        "references": [
          {
            "title": "Society for Endocrinology｜症狀性低血鈉急症 2022",
            "url": "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf",
            "scope": "支持症狀性低鈉緊急評估、受監測的治療及避免矯正過快；病因分類須另整合容量、滲透壓與用藥，不提供矯正速度或劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "依計畫追蹤血鈉、尿量及神經反應，注意矯正過快並交接責任",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "頭痛改善就停止追蹤血鈉",
            "grade": "bad",
            "min": 4,
            "why": "血鈉仍可能持續變動，症狀改善不代表過程已安全結束。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "盡快一次恢復正常鈉值",
            "grade": "ok",
            "min": 3,
            "why": "過快矯正可能有風險，應依專科計畫調整而非追求一次正常。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "腦下垂體術後幾天，今天反胃又頭昏｜復盤重點",
      "points": [
        "症狀性低鈉可能需要緊急處理，術後病因仍需鑑別，不能只看單次數字。",
        "低鈉處理需要動態監測，症狀改善並不代表可取消觀察。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b23",
    "bed": "08C",
    "nurse": "小雯",
    "name": "陳先生",
    "short": "長期類固醇的病人，今天吐到吃不下",
    "who": "63 歲 · 長期類固醇的病人，今天吐到吃不下",
    "baseline": "63 歲，腦瘤水腫長期使用類固醇，發燒嘔吐後無法服藥，現低血壓與虛弱。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Society for Endocrinology｜Adrenal crisis",
        "url": "https://www.endocrinology.org/clinical-practice/clinical-guidance/adrenal-crisis/"
      }
    ],
    "call": "醫師，{bed} 今天的類固醇沒吃進去，現在站起來快昏倒。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「今天的類固醇沒吃進去，現在站起來快昏倒。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "應同步考慮哪些問題？",
        "rationale": "長期類固醇與急性壓力可能帶來腎上腺功能風險，仍需同時評估其他休克原因。",
        "references": [
          {
            "title": "Society for Endocrinology｜Adrenal crisis",
            "url": "https://www.endocrinology.org/clinical-practice/clinical-guidance/adrenal-crisis/",
            "scope": "支持疑似腎上腺危象的及時緊急處理；採檢不應造成重大延遲，不提供替代劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即評估循環與感染，核對類固醇暴露及漏藥，疑危象時即時求援",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先等病人能吃飯，再補口服藥",
            "grade": "bad",
            "min": 4,
            "why": "目前有低血壓，不能只等口服恢復。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只因有發燒就排除內分泌因素",
            "grade": "ok",
            "min": 3,
            "why": "感染與內分泌問題可能並存。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "資深醫師高度懷疑危象，抽血還沒回來，怎麼配合？",
        "rationale": "疑危象需要及時處理，不宜以完整確認為啟動支持的前提。",
        "references": [
          {
            "title": "Society for Endocrinology｜Adrenal crisis",
            "url": "https://www.endocrinology.org/clinical-practice/clinical-guidance/adrenal-crisis/",
            "scope": "支持疑似腎上腺危象的及時緊急處理；採檢不應造成重大延遲，不提供替代劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "按緊急計畫協助循環與類固醇支持，採檢不造成重大治療延誤",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "一定等 cortisol 結果才開始任何處理",
            "grade": "bad",
            "min": 4,
            "why": "檢查可能延遲，不能因此擱置臨床急症。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "一次好轉即可省略後續用藥與追蹤交班",
            "grade": "ok",
            "min": 3,
            "why": "急性處理後仍須確認持續計畫與漏藥原因。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "長期類固醇的病人，今天吐到吃不下｜復盤重點",
      "points": [
        "長期類固醇與急性壓力可能帶來腎上腺功能風險，仍需同時評估其他休克原因。",
        "疑危象需要及時處理，不宜以完整確認為啟動支持的前提。"
      ]
    },
    "states": {
      "start": {
        "hr": 118,
        "bp": [
          78,
          46
        ],
        "spo2": 97,
        "mind": "虛弱，循環不穩",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 118,
        "bp": [
          78,
          46
        ],
        "spo2": 97,
        "mind": "虛弱，循環不穩",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 118,
        "bp": [
          78,
          46
        ],
        "spo2": 97,
        "mind": "虛弱，循環不穩",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 118,
        "bp": [
          78,
          46
        ],
        "spo2": 97,
        "mind": "虛弱，循環不穩",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b24",
    "bed": "11B",
    "nurse": "佳穎",
    "name": "黃女士",
    "short": "尿量少了，但鈉也一路往下",
    "who": "55 歲 · 尿量少了，但鈉也一路往下",
    "baseline": "55 歲，已知 CDI 長期用 desmopressin，住院期間補液增加，現在頭痛與新低鈉；非近期手術。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Society for Endocrinology｜已知 CDI 住院管理",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/"
      }
    ],
    "call": "醫師，{bed} 原本尿很多，現在很少，下一次藥快到時間了。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「原本尿很多，現在很少，下一次藥快到時間了。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "下一次藥到點前應做什麼？",
        "rationale": "尿量減少與低鈉提示水鈉需要重新平衡，不能只按時程不看臨床變化。",
        "references": [
          {
            "title": "Society for Endocrinology｜已知 CDI 住院管理",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/",
            "scope": "支持已知 CDI 的藥物、水分與血鈉監測；不涵蓋初診、腦下垂體術後圍術期或孕期；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "先核對血鈉、輸入輸出、容量與症狀，立即請內分泌共同調整個別計畫",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "照平常時程給藥，低鈉明天再追",
            "grade": "bad",
            "min": 4,
            "why": "已出現症狀與低鈉，不宜不經評估照舊。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "永久停掉全部 CDI 治療即可",
            "grade": "ok",
            "min": 3,
            "why": "暫時失衡不等於已知疾病永久消失，需監測與專科計畫。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊已重新安排補液與藥物，如何交班？",
        "rationale": "需要讓接班者知道現在與原計畫有何不同，避免自動恢復舊醫囑。",
        "references": [
          {
            "title": "Society for Endocrinology｜已知 CDI 住院管理",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/",
            "scope": "支持已知 CDI 的藥物、水分與血鈉監測；不涵蓋初診、腦下垂體術後圍術期或孕期；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "清楚交代調整原因、下一次給藥判準與血鈉尿量追蹤者",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只刪一筆醫囑，不說理由",
            "grade": "bad",
            "min": 4,
            "why": "後續人員可能誤以為漏藥而恢復舊處置。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "尿量暫時正常後取消全部追蹤",
            "grade": "ok",
            "min": 3,
            "why": "水鈉仍可能波動，應依計畫持續監測。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "尿量少了，但鈉也一路往下｜復盤重點",
      "points": [
        "尿量減少與低鈉提示水鈉需要重新平衡，不能只按時程不看臨床變化。",
        "需要讓接班者知道現在與原計畫有何不同，避免自動恢復舊醫囑。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b25",
    "bed": "11C",
    "nurse": "怡君",
    "name": "王先生",
    "short": "有 shunt，這次腦室看起來差不多",
    "who": "34 歲 · 有 shunt，這次腦室看起來差不多",
    "baseline": "34 歲，長期 VP shunt，新的頭痛嘔吐與嗜睡；初步 CT 腦室大小與舊片接近。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
        "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/"
      },
      {
        "title": "Riyadh 2021｜分流故障與腦室大小未變的觀察研究",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8015495/"
      }
    ],
    "call": "醫師，{bed} 家屬說上一次 shunt 出問題也是這樣，可是這次片子沒變大。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬說上一次 shunt 出問題也是這樣，可是這次片子沒變大。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "怎樣解讀片子與症狀不一致？",
        "rationale": "結構影像只是評估一部分；本題的新嗜睡仍需釐清，包括設備與非設備病因。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持設備感染評估與培養限制；機械性分流異常須神外評估，本來源不單獨決定分流閥設定或設備操作；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "Riyadh 2021｜分流故障與腦室大小未變的觀察研究",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8015495/",
            "scope": "小型單中心回溯性修管病例研究，提示有故障而腦室未增大的可能；不是一般人群發生率，也不是成人完整管理指引。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不以腦室大小未變單獨排除功能異常，整合症狀、基準、設備與專科評估",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "腦室沒變大，直接排除所有 shunt 問題",
            "grade": "bad",
            "min": 4,
            "why": "單一影像比較不能完整回答設備功能與臨床惡化。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只憑家屬熟悉症狀立即確診阻塞",
            "grade": "ok",
            "min": 3,
            "why": "病史重要，但仍需檢查與鑑別，不能單憑相似感受確診。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "家屬想先自行按壓儲液囊測試，如何處理？",
        "rationale": "裝置處理需專業判斷；不能以非標準操作替代整體評估。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持設備感染評估與培養限制；機械性分流異常須神外評估，本來源不單獨決定分流閥設定或設備操作；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "Riyadh 2021｜分流故障與腦室大小未變的觀察研究",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8015495/",
            "scope": "小型單中心回溯性修管病例研究，提示有故障而腦室未增大的可能；不是一般人群發生率，也不是成人完整管理指引。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請停止自行測試，由受訓神外團隊按設備與院內流程評估",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "請家屬多壓幾次觀察有沒有改善",
            "grade": "bad",
            "min": 4,
            "why": "非專業測試可能有風險，不能作為通用處置。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "若暫時清醒就取消求援",
            "grade": "ok",
            "min": 3,
            "why": "短暫波動不代表設備與其他病因已排除。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "有 shunt，這次腦室看起來差不多｜復盤重點",
      "points": [
        "結構影像只是評估一部分；本題的新嗜睡仍需釐清，包括設備與非設備病因。",
        "裝置處理需專業判斷；不能以非標準操作替代整體評估。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b26",
    "bed": "04A",
    "nurse": "小雯",
    "name": "林女士",
    "short": "分流後站起就痛，躺下好一些",
    "who": "72 歲 · 分流後站起就痛，躺下好一些",
    "baseline": "72 歲，分流術後頭痛與姿勢相關，伴偶爾噁心；未見明顯新局部缺損。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "日本 iNPH 指引第三版 2021",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/"
      }
    ],
    "call": "醫師，{bed} 他說躺下好一點，家屬問是不是閥調太低。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他說躺下好一點，家屬問是不是閥調太低。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "現在最合適的評估？",
        "rationale": "姿勢性頭痛可提示引流相關問題，但不是單靠症狀確診，仍需評估併發症。",
        "references": [
          {
            "title": "日本 iNPH 指引第三版 2021",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/",
            "scope": "支持 iNPH 綜合評估、tap test 的限制及分流適應症討論；只連結原文，未重製其圖表，也不以個別症狀保證療效；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "核對症狀時間與姿勢、神經基準和設備設定，請神外評估過度引流及其他原因",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "症狀很典型，直接請家屬自行調閥",
            "grade": "bad",
            "min": 4,
            "why": "閥值需由專業團隊依設備與病況處理，不能由家屬調整。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "躺下會改善就視為無害",
            "grade": "ok",
            "min": 3,
            "why": "改善方式有診斷線索，但不代表可排除相關併發症。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊安排影像與裝置評估，復盤該帶走什麼？",
        "rationale": "引流治療需要平衡效益與風險，單次改善不保證問題已解決。",
        "references": [
          {
            "title": "日本 iNPH 指引第三版 2021",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/",
            "scope": "支持 iNPH 綜合評估、tap test 的限制及分流適應症討論；只連結原文，未重製其圖表，也不以個別症狀保證療效；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "症狀、影像與設定需共同解讀，調整後仍要追蹤功能與頭痛",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "用一個固定閥值套用所有患者",
            "grade": "bad",
            "min": 4,
            "why": "不同裝置、病況與反應不能用同一設定概括。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "調整後當下沒痛就不必追蹤",
            "grade": "ok",
            "min": 3,
            "why": "後續功能與併發症仍須依計畫觀察。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "分流後站起就痛，躺下好一些｜復盤重點",
      "points": [
        "姿勢性頭痛可提示引流相關問題，但不是單靠症狀確診，仍需評估併發症。",
        "引流治療需要平衡效益與風險，單次改善不保證問題已解決。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b27",
    "bed": "04B",
    "nurse": "佳穎",
    "name": "陳先生",
    "short": "EVD 接頭鬆開，床單有液體",
    "who": "60 歲 · EVD 接頭鬆開，床單有液體",
    "baseline": "60 歲，神經觀察區與加護團隊共同照護，留置 EVD；翻身後發現系統疑似斷開。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NHS GGC｜EVD 管理",
        "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf"
      }
    ],
    "call": "醫師，{bed} 接頭剛才掉開了，現在病人還會回答，怎麼辦？",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「接頭剛才掉開了，現在病人還會回答，怎麼辦？」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "第一步怎麼做？",
        "rationale": "系統中斷涉及引流與感染風險，需專業流程；遊戲不教授重接技術。",
        "references": [
          {
            "title": "NHS GGC｜EVD 管理",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持受訓團隊依規範管理 EVD、異常回報與轉送交接；屬當地流程，不是台灣通用操作標準，不教高度、夾閉或沖洗技術；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即評估病人並請受訓團隊按無菌與設備異常流程處理、通知神外",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "擦乾後隨手接回去就繼續觀察",
            "grade": "bad",
            "min": 4,
            "why": "非標準重接不應取代無菌與設備安全流程。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "病人清醒，先等例行換班再報",
            "grade": "ok",
            "min": 3,
            "why": "當下清醒不會消除設備中斷的風險。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "系統已由團隊處理，還要留下什麼？",
        "rationale": "事件時間與處理可協助後續追蹤，不只是記設備已修好。",
        "references": [
          {
            "title": "NHS GGC｜EVD 管理",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持受訓團隊依規範管理 EVD、異常回報與轉送交接；屬當地流程，不是台灣通用操作標準，不教高度、夾閉或沖洗技術；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "記錄中斷時點、病人神經變化、已做處理與後續監測／感染評估安排",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只交班接頭已接回",
            "grade": "bad",
            "min": 4,
            "why": "會漏掉暴露過程與需要追蹤的風險。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "無發燒就保證沒有感染可能",
            "grade": "ok",
            "min": 3,
            "why": "感染不一定立即表現，後續仍須按計畫追蹤。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "EVD 接頭鬆開，床單有液體｜復盤重點",
      "points": [
        "系統中斷涉及引流與感染風險，需專業流程；遊戲不教授重接技術。",
        "事件時間與處理可協助後續追蹤，不只是記設備已修好。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b28",
    "bed": "04C",
    "nurse": "怡君",
    "name": "黃女士",
    "short": "帶著 EVD 去檢查，誰接手？",
    "who": "57 歲 · 帶著 EVD 去檢查，誰接手？",
    "baseline": "57 歲，EVD 留置中，需轉送影像檢查；院內規定由受訓人員管理系統與搬動。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NHS GGC｜EVD 管理",
        "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf"
      }
    ],
    "call": "醫師，{bed} 推床到了，可是沒人知道轉送時的引流計畫。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「推床到了，可是沒人知道轉送時的引流計畫。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "轉送前最需要確認？",
        "rationale": "安全轉送需要明確的設備管理與責任交接，不在遊戲內自行指定夾閉或高度。",
        "references": [
          {
            "title": "NHS GGC｜EVD 管理",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持受訓團隊依規範管理 EVD、異常回報與轉送交接；屬當地流程，不是台灣通用操作標準，不教高度、夾閉或沖洗技術；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "確認病人基準、轉送醫囑、受訓陪同者與設備監測責任",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先送到影像室，再由現場決定裝置怎麼辦",
            "grade": "bad",
            "min": 4,
            "why": "轉送前未確認計畫會造成責任與設備管理缺口。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "交給任何會推床的人即可",
            "grade": "ok",
            "min": 3,
            "why": "搬動與管理 EVD 的能力不等同一般運送。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "回到病床後應如何收尾？",
        "rationale": "轉送後的重新核對可發現搬動相關差異，不能只看人已回床。",
        "references": [
          {
            "title": "NHS GGC｜EVD 管理",
            "url": "https://rightdecisions.scot.nhs.uk/media/u2jpggxh/external-ventricular-drain-management-neurosurgery-v5-311.pdf",
            "scope": "支持受訓團隊依規範管理 EVD、異常回報與轉送交接；屬當地流程，不是台灣通用操作標準，不教高度、夾閉或沖洗技術；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "由受訓人員依醫囑重新核對系統、神經狀態與引流紀錄，確認承接",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "病人沒有抱怨就不必核對系統",
            "grade": "bad",
            "min": 4,
            "why": "意識或主觀感受不足以代替裝置與神經觀察。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "依記憶恢復設定，不需看醫囑",
            "grade": "ok",
            "min": 3,
            "why": "記憶不能取代最新醫囑與設備流程。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "帶著 EVD 去檢查，誰接手？｜復盤重點",
      "points": [
        "安全轉送需要明確的設備管理與責任交接，不在遊戲內自行指定夾閉或高度。",
        "轉送後的重新核對可發現搬動相關差異，不能只看人已回床。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b29",
    "bed": "06A",
    "nurse": "小雯",
    "name": "王先生",
    "short": "EVD 病人發燒，Gram stain 陰性",
    "who": "49 歲 · EVD 病人發燒，Gram stain 陰性",
    "baseline": "49 歲，EVD 留置數日後發燒與意識波動；已取得部分 CSF 檢驗，Gram stain 未見菌。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
        "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/"
      }
    ],
    "call": "醫師，{bed} 檢驗沒看到細菌，是不是不用再擔心？",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「檢驗沒看到細菌，是不是不用再擔心？」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "怎麼解讀陰性染色？",
        "rationale": "陰性初步檢查不能取代培養及臨床評估，尤其設備與用藥會影響結果。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持設備感染評估與培養限制；機械性分流異常須神外評估，本來源不單獨決定分流閥設定或設備操作；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不能單靠陰性染色排除設備感染，整合症狀、培養與其他感染來源",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "染色陰性就停止所有培養追蹤",
            "grade": "bad",
            "min": 4,
            "why": "初步陰性不足以結束本題疑慮。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只因有 EVD 就認定發燒一定來自設備",
            "grade": "ok",
            "min": 3,
            "why": "仍需鑑別其他來源，不可單憑設備確診。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "現在最合適的協調？",
        "rationale": "診斷、抗菌策略與設備處理應整合並由適當團隊決策。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持設備感染評估與培養限制；機械性分流異常須神外評估，本來源不單獨決定分流閥設定或設備操作；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請神外與感染團隊共同訂採檢、治療及設備評估計畫，交代結果追蹤者",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "等下一次高燒才開始聯絡",
            "grade": "bad",
            "min": 4,
            "why": "已有意識變化與設備風險，不宜靠發燒高度決定是否求援。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "請未受訓人員反覆取 CSF 增加把握",
            "grade": "ok",
            "min": 3,
            "why": "採檢須有適應症並依無菌與設備流程。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "EVD 病人發燒，Gram stain 陰性｜復盤重點",
      "points": [
        "陰性初步檢查不能取代培養及臨床評估，尤其設備與用藥會影響結果。",
        "診斷、抗菌策略與設備處理應整合並由適當團隊決策。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b30",
    "bed": "06B",
    "nurse": "佳穎",
    "name": "林女士",
    "short": "aSAH 第八天，說話突然變慢",
    "who": "62 歲 · aSAH 第八天，說話突然變慢",
    "baseline": "62 歲，動脈瘤處理後第八天，先前清醒；現在語言與手部功能改變，沒有目擊抽搐。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "AHA/ASA 2023｜aSAH 指引重點",
        "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know"
      }
    ],
    "call": "醫師，{bed} 早上還能講完整句，現在回答很短，右手也慢。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「早上還能講完整句，現在回答很短，右手也慢。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "最先怎麼整合病程？",
        "rationale": "時間點有助判斷，但不能只憑術後日數確診 DCI，仍需快速排除其他原因。",
        "references": [
          {
            "title": "AHA/ASA 2023｜aSAH 指引重點",
            "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know",
            "scope": "支持 aSAH 的多專科照護、水腦與延遲性腦缺血辨識；本題不指定灌流或血壓治療目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即評估新神經缺損，考慮延遲性缺血、水腦、再出血與發作等鑑別",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "第八天一定是 DCI，省略其他評估",
            "grade": "bad",
            "min": 4,
            "why": "時間相符不是唯一診斷證據。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "動脈瘤已處理，不能再有危險原因",
            "grade": "ok",
            "min": 3,
            "why": "病灶已處理不等於後續神經風險消失。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊正在安排影像與監測，你怎麼配合？",
        "rationale": "DCI 等問題的處理需臨床、影像與循環狀態整合，不自行套用固定血壓目標。",
        "references": [
          {
            "title": "AHA/ASA 2023｜aSAH 指引重點",
            "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know",
            "scope": "支持 aSAH 的多專科照護、水腦與延遲性腦缺血辨識；本題不指定灌流或血壓治療目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "提供最後正常時間、缺損趨勢與生理資料，依個別計畫支持與追蹤",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "自行對所有 aSAH 使用同一升壓方案",
            "grade": "bad",
            "min": 4,
            "why": "治療需個別風險評估與團隊決策。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "等到功能完全喪失再回報比較明確",
            "grade": "ok",
            "min": 3,
            "why": "新變化已值得立即回報，不需等待更嚴重。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "aSAH 第八天，說話突然變慢｜復盤重點",
      "points": [
        "時間點有助判斷，但不能只憑術後日數確診 DCI，仍需快速排除其他原因。",
        "DCI 等問題的處理需臨床、影像與循環狀態整合，不自行套用固定血壓目標。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b31",
    "bed": "06C",
    "nurse": "怡君",
    "name": "陳先生",
    "short": "aSAH 低鈉，先限水嗎",
    "who": "58 歲 · aSAH 低鈉，先限水嗎",
    "baseline": "58 歲，aSAH 住院中，血鈉下降並有尿量與輸入輸出改變；尚未完整評估容量。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Society for Endocrinology｜症狀性低血鈉急症 2022",
        "url": "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf"
      }
    ],
    "call": "醫師，{bed} 她今天鈉比昨天低，有人建議先把水限掉。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「她今天鈉比昨天低，有人建議先把水限掉。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "對限水建議最合適的回應？",
        "rationale": "低鈉是結果而非單一病因，特別是神經急症時不能未評估就套用限水。",
        "references": [
          {
            "title": "Society for Endocrinology｜症狀性低血鈉急症 2022",
            "url": "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf",
            "scope": "支持症狀性低鈉緊急評估、受監測的治療及避免矯正過快；病因分類須另整合容量、滲透壓與用藥，不提供矯正速度或劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "先整合症狀、容量、尿量、滲透壓與用藥，由團隊辨認低鈉原因",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只看低鈉就一律限水",
            "grade": "bad",
            "min": 4,
            "why": "不同病因與容量狀態的處理可能不同。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "等鈉自行回升，先不用看出入量",
            "grade": "ok",
            "min": 3,
            "why": "趨勢與水分資料是此時重要資訊。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "血鈉繼續下降且出現意識變化，下一步？",
        "rationale": "症狀變化需要緊急回應；病因分類不應延誤症狀性急症處理。",
        "references": [
          {
            "title": "Society for Endocrinology｜症狀性低血鈉急症 2022",
            "url": "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf",
            "scope": "支持症狀性低鈉緊急評估、受監測的治療及避免矯正過快；病因分類須另整合容量、滲透壓與用藥，不提供矯正速度或劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "即時升級評估與受監測處理，同時釐清神經與代謝病因",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "完成所有病因檢驗後才開始求援",
            "grade": "bad",
            "min": 4,
            "why": "檢查可並行，不應成為延後支援的前提。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只追求迅速恢復正常數值",
            "grade": "ok",
            "min": 3,
            "why": "低鈉治療須避免不當矯正，不能只以正常數字為目標。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "aSAH 低鈉，先限水嗎｜復盤重點",
      "points": [
        "低鈉是結果而非單一病因，特別是神經急症時不能未評估就套用限水。",
        "症狀變化需要緊急回應；病因分類不應延誤症狀性急症處理。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b32",
    "bed": "07A",
    "nurse": "小雯",
    "name": "黃女士",
    "short": "檢查發現小動脈瘤，這次頭痛一定是它？",
    "who": "44 歲 · 檢查發現小動脈瘤，這次頭痛一定是它？",
    "baseline": "44 歲，因頭痛檢查發現未破裂小動脈瘤，未見明確出血，神經狀態正常；頭痛評估尚未完成。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "AHA/ASA 2023｜aSAH 指引重點",
        "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know"
      },
      {
        "title": "ESO 2022｜未破裂顱內動脈瘤指引",
        "url": "https://academic.oup.com/esj/article/7/3/LXXXI/8273738"
      }
    ],
    "call": "醫師，{bed} 家屬看到動脈瘤三個字，很怕今晚就會破。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬看到動脈瘤三個字，很怕今晚就會破。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "應如何解釋影像與症狀？",
        "rationale": "發現動脈瘤不自動等於它解釋所有頭痛；也不能未評估就保證沒有急症。",
        "references": [
          {
            "title": "AHA/ASA 2023｜aSAH 指引重點",
            "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know",
            "scope": "支持 aSAH 的多專科照護、水腦與延遲性腦缺血辨識；本題不指定灌流或血壓治療目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "ESO 2022｜未破裂顱內動脈瘤指引",
            "url": "https://academic.oup.com/esj/article/7/3/LXXXI/8273738",
            "scope": "支持未破裂動脈瘤個別化風險效益、多專科與追蹤討論；有症狀時仍須先釐清是否急性出血。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "區分已知影像發現與尚待釐清的頭痛病因，重新檢視出血風險與診斷路徑",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只要有動脈瘤，這次一定是破裂",
            "grade": "bad",
            "min": 4,
            "why": "有動脈瘤與有破裂證據是不同判斷。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "體積小就保證永遠不會破",
            "grade": "ok",
            "min": 3,
            "why": "不能用單一大小保證未來風險。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "目前未確診破裂，怎麼安排後續？",
        "rationale": "本題重點是診斷不確定性與專科承接，不用單一影像決定所有處置。",
        "references": [
          {
            "title": "AHA/ASA 2023｜aSAH 指引重點",
            "url": "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage/top-things-to-know",
            "scope": "支持 aSAH 的多專科照護、水腦與延遲性腦缺血辨識；本題不指定灌流或血壓治療目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "ESO 2022｜未破裂顱內動脈瘤指引",
            "url": "https://academic.oup.com/esj/article/7/3/LXXXI/8273738",
            "scope": "支持未破裂動脈瘤個別化風險效益、多專科與追蹤討論；有症狀時仍須先釐清是否急性出血。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請血管團隊依症狀、影像與個人風險討論追蹤或治療，交代急變回報",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "所有小動脈瘤一律立即手術",
            "grade": "bad",
            "min": 4,
            "why": "治療與追蹤需個別風險與效益討論。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "未見出血即取消所有血管追蹤",
            "grade": "ok",
            "min": 3,
            "why": "急症評估與未破裂病灶後續評估是兩件事。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "檢查發現小動脈瘤，這次頭痛一定是它？｜復盤重點",
      "points": [
        "發現動脈瘤不自動等於它解釋所有頭痛；也不能未評估就保證沒有急症。",
        "本題重點是診斷不確定性與專科承接，不用單一影像決定所有處置。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b33",
    "bed": "07B",
    "nurse": "佳穎",
    "name": "王先生",
    "short": "禁食之後，原本的抗發作藥不見了",
    "who": "39 歲 · 禁食之後，原本的抗發作藥不見了",
    "baseline": "39 歲，既有癲癇用藥，因檢查禁食後未完成替代給藥計畫；今晚出現短暫局部抽動。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG217｜重積、反覆與持續發作",
        "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
      }
    ],
    "call": "醫師，{bed} 早晚藥都因為 NPO 沒給，現在手又抽了一下。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「早晚藥都因為 NPO 沒給，現在手又抽了一下。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "要先核對什麼？",
        "rationale": "禁食不等於可無計畫中斷抗發作治療，出現症狀需即時評估。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估發作時間與恢復、ABC／血糖，核對漏藥並立即聯絡既定治療團隊",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "禁食就先停全部藥，等能吃再說",
            "grade": "bad",
            "min": 4,
            "why": "給藥路徑與是否可中斷須另有計畫。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "短暫抽動就先不記錄時間",
            "grade": "ok",
            "min": 3,
            "why": "發作與恢復時間會影響急迫性與後續判斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "病人恢復基準，團隊安排替代路徑，怎麼防止再漏？",
        "rationale": "需要能延續的藥物與觀察計畫，而非一次補給後結案。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "交班最後用藥、漏藥區間、替代路徑與回復口服條件",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "自行把漏的劑量一次全部補齊",
            "grade": "bad",
            "min": 4,
            "why": "補藥策略需依藥物與病況由團隊決定。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "改了給藥路徑就不必再追蹤發作",
            "grade": "ok",
            "min": 3,
            "why": "風險與病因仍需觀察，不能由改路徑保證。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "禁食之後，原本的抗發作藥不見了｜復盤重點",
      "points": [
        "禁食不等於可無計畫中斷抗發作治療，出現症狀需即時評估。",
        "需要能延續的藥物與觀察計畫，而非一次補給後結案。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b34",
    "bed": "07C",
    "nurse": "怡君",
    "name": "林女士",
    "short": "嘴角一直抽，卻沒有全身抽搐",
    "who": "66 歲 · 嘴角一直抽，卻沒有全身抽搐",
    "baseline": "66 歲，顱內病灶住院，意識波動且反覆嘴角抽動；未回到交班基準。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE MIB279｜持續 EEG 適用資訊",
        "url": "https://www.nice.org.uk/advice/mib279/chapter/The-technology"
      }
    ],
    "call": "醫師，{bed} 他沒有整個人抽，只是嘴角一下下，叫他又不太回答。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他沒有整個人抽，只是嘴角一下下，叫他又不太回答。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "這種表現要怎麼看待？",
        "rationale": "未見全身抽搐不代表沒有發作；需要結合意識與細微動作評估。",
        "references": [
          {
            "title": "NICE MIB279｜持續 EEG 適用資訊",
            "url": "https://www.nice.org.uk/advice/mib279/chapter/The-technology",
            "scope": "支持持續 EEG 用於難以由臨床觀察辨認的發作情境；此為技術資訊，不代表每位嗜睡病人皆需此設備；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "將局部細微發作列入鑑別，評估 ABC、血糖與時間軸並求援",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "沒有全身抽搐就不能是 seizure",
            "grade": "bad",
            "min": 4,
            "why": "發作表現可以局部或不明顯。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只因嘴角動就立即定為持續重積",
            "grade": "ok",
            "min": 3,
            "why": "外觀不能單獨確診，還需臨床與必要檢查。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "可見動作停止但意識仍波動，團隊下一步？",
        "rationale": "動作停止不能完整排除持續電性發作，仍須避免單一診斷定錨。",
        "references": [
          {
            "title": "NICE MIB279｜持續 EEG 適用資訊",
            "url": "https://www.nice.org.uk/advice/mib279/chapter/The-technology",
            "scope": "支持持續 EEG 用於難以由臨床觀察辨認的發作情境；此為技術資訊，不代表每位嗜睡病人皆需此設備；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "依持續疑慮討論 EEG 與其他意識病因，維持安全監測",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "動作停了就取消所有後續評估",
            "grade": "bad",
            "min": 4,
            "why": "意識未回基準仍需釐清。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "沒有 EEG 立刻可做，就停止臨床處理",
            "grade": "ok",
            "min": 3,
            "why": "檢查限制不應使安全監測與團隊處理停擺。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "嘴角一直抽，卻沒有全身抽搐｜復盤重點",
      "points": [
        "未見全身抽搐不代表沒有發作；需要結合意識與細微動作評估。",
        "動作停止不能完整排除持續電性發作，仍須避免單一診斷定錨。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b35",
    "bed": "08B",
    "nurse": "小雯",
    "name": "陳先生",
    "short": "抽搐後一邊無力，是 Todd 嗎",
    "who": "47 歲 · 抽搐後一邊無力，是 Todd 嗎",
    "baseline": "47 歲，目擊發作後清醒但左手無力，無既往相同缺損紀錄；最後正常時間可確認。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG128｜急性中風辨識與初期處理",
        "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 有人說抽完本來就會沒力，想再看一下。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「有人說抽完本來就會沒力，想再看一下。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "哪個策略較適合？",
        "rationale": "發作後無力是鑑別之一，但不能不經評估就排除急性血管或結構病因。",
        "references": [
          {
            "title": "NICE NG128｜急性中風辨識與初期處理",
            "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations",
            "scope": "支持新神經缺損快速評估、血糖、影像及吞嚥安全；術後再灌流資格須專科個別判斷，不能直接套用一般路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "重新評估血糖與局部缺損、確認時點，按可能中風／結構病變緊急評估",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先認定 Todd paralysis，固定等數小時",
            "grade": "bad",
            "min": 4,
            "why": "可能延誤其他時間敏感病因。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只因發作就完全排除中風",
            "grade": "ok",
            "min": 3,
            "why": "發作與急性腦病變可同時存在。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "家屬問是不是很快會恢復，如何說？",
        "rationale": "恢復速度取決於病因，當下不宜以一種假設保證結局。",
        "references": [
          {
            "title": "NICE NG128｜急性中風辨識與初期處理",
            "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations",
            "scope": "支持新神經缺損快速評估、血糖、影像及吞嚥安全；術後再灌流資格須專科個別判斷，不能直接套用一般路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "說明目前仍有不同可能，先完成必要評估，再依趨勢更新",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "直接保證睡醒就好",
            "grade": "bad",
            "min": 4,
            "why": "目前無足夠資料作這個保證。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "必須等完全不動才值得影像",
            "grade": "ok",
            "min": 3,
            "why": "局部新無力已值得及時評估。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "抽搐後一邊無力，是 Todd 嗎｜復盤重點",
      "points": [
        "發作後無力是鑑別之一，但不能不經評估就排除急性血管或結構病因。",
        "恢復速度取決於病因，當下不宜以一種假設保證結局。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b36",
    "bed": "08C",
    "nurse": "佳穎",
    "name": "黃女士",
    "short": "腦瘤病人的第一次發作",
    "who": "51 歲 · 腦瘤病人的第一次發作",
    "baseline": "51 歲，腦腫瘤追蹤中，第一次目擊全身抽搐約兩分鐘，現已清醒；未使用抗發作藥。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG217｜重積、反覆與持續發作",
        "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
      }
    ],
    "call": "醫師，{bed} 她說之前沒發生過，現在擔心是不是腫瘤一定長大了。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「她說之前沒發生過，現在擔心是不是腫瘤一定長大了。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "發作停止後應怎麼評估？",
        "rationale": "第一次發作需整合原因與安全計畫，停止並不等於所有風險結束。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "確認恢復基準、神經與誘因、血糖及用藥，通知團隊評估結構病因與後續計畫",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "已停止且清醒就不需再評估",
            "grade": "bad",
            "min": 4,
            "why": "首次發作與既有腦病灶仍需專科接續。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "第一次發作一定代表腫瘤進展",
            "grade": "ok",
            "min": 3,
            "why": "可能有多種誘因，不能由單一事件確定影像變化。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊訂定用藥與觀察計畫，交班最重要？",
        "rationale": "可重現的事件描述與安全網比只寫抽過一次更有用。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "記錄發作型態、時間、恢復、計畫及再發時聯絡方式",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只有發作超過某個時間才需要記錄",
            "grade": "bad",
            "min": 4,
            "why": "短發作也可提供重要診斷與追蹤資訊。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "未再發作就保證治療不需調整",
            "grade": "ok",
            "min": 3,
            "why": "後續需依專科評估與反應更新。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "腦瘤病人的第一次發作｜復盤重點",
      "points": [
        "第一次發作需整合原因與安全計畫，停止並不等於所有風險結束。",
        "可重現的事件描述與安全網比只寫抽過一次更有用。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b37",
    "bed": "11B",
    "nurse": "怡君",
    "name": "王先生",
    "short": "反覆發作，氣道也開始不安全",
    "who": "42 歲 · 反覆發作，氣道也開始不安全",
    "baseline": "42 歲，短時間多次全身發作且之間未恢復，呼吸與分泌物處理能力受影響。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG217｜重積、反覆與持續發作",
        "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
      }
    ],
    "call": "醫師，{bed} 他又開始抽，兩次中間都沒有真的醒來。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他又開始抽，兩次中間都沒有真的醒來。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "此時哪一個優先順序較適當？",
        "rationale": "反覆發作且未恢復有急迫性，呼吸安全與控制發作需由團隊同步處理。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即啟動急救與發作處理計畫，評估氣道通氣、血糖與時間",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先完成詳細病史問答再聯絡",
            "grade": "bad",
            "min": 4,
            "why": "病史可由同事協助，不能延誤急症支援。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只要每次都會停，就不算需要緊急回應",
            "grade": "ok",
            "min": 3,
            "why": "次與次之間是否恢復也是重要條件。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "第一線處理後仍反覆發作，怎麼安排？",
        "rationale": "持續或反覆發作可能需更高層級支持，不能無限重複同一階段。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即升級至適當急救／加護與神經團隊，交代已給處理及反應",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "繼續單獨等同一措施起效",
            "grade": "bad",
            "min": 4,
            "why": "持續發作與呼吸風險需要及時升級。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "先轉送無監測環境再說",
            "grade": "ok",
            "min": 3,
            "why": "轉送本身需安全氣道與監測、接收責任。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "反覆發作，氣道也開始不安全｜復盤重點",
      "points": [
        "反覆發作且未恢復有急迫性，呼吸安全與控制發作需由團隊同步處理。",
        "持續或反覆發作可能需更高層級支持，不能無限重複同一階段。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b38",
    "bed": "11C",
    "nurse": "小雯",
    "name": "林女士",
    "short": "背痛之外，會陰感覺也變了",
    "who": "36 歲 · 背痛之外，會陰感覺也變了",
    "baseline": "36 歲，腰痛放射至腿，今晚出現會陰麻木與排尿感覺改變；腿仍可走。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG127 §1.7.3｜疑似馬尾症候群轉介",
        "url": "https://www.nice.org.uk/guidance/ng127/chapter/Recommendations-for-adults-aged-over-16"
      }
    ],
    "call": "醫師，{bed} 他還能走，但說擦屁股時感覺不太一樣。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他還能走，但說擦屁股時感覺不太一樣。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "能走路是否能降低至門診追蹤？",
        "rationale": "新的會陰與膀胱症狀是重要警訊，肢體功能相對保留也需評估。",
        "references": [
          {
            "title": "NICE NG127 §1.7.3｜疑似馬尾症候群轉介",
            "url": "https://www.nice.org.uk/guidance/ng127/chapter/Recommendations-for-adults-aged-over-16",
            "scope": "支持背痛放射至腿合併新膀胱、腸道、性功能或會陰症狀立即按路徑評估；單一陰性檢查不能替代完整臨床判斷；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不能只用步行能力排除馬尾問題，立即按路徑完整評估與聯絡",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "走得動就先不用處理會陰症狀",
            "grade": "bad",
            "min": 4,
            "why": "步行不等同所有神經功能正常。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "等到完全尿不出來再啟動流程",
            "grade": "ok",
            "min": 3,
            "why": "不應等待更晚期表現才處理新警訊。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "一次床邊檢查結果不明確，應如何接續？",
        "rationale": "不能用單一不明確檢查抹除病史警訊，需持續釐清。",
        "references": [
          {
            "title": "NICE NG127 §1.7.3｜疑似馬尾症候群轉介",
            "url": "https://www.nice.org.uk/guidance/ng127/chapter/Recommendations-for-adults-aged-over-16",
            "scope": "支持背痛放射至腿合併新膀胱、腸道、性功能或會陰症狀立即按路徑評估；單一陰性檢查不能替代完整臨床判斷；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "綜合症狀與時間，請專科評估緊急影像，記錄不確定性與趨勢",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "單項檢查不明確就直接排除",
            "grade": "bad",
            "min": 4,
            "why": "證據不足與排除診斷是不同意思。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "等明天換人檢查，先不聯絡",
            "grade": "ok",
            "min": 3,
            "why": "已有急症疑慮時，不宜將再評估延至例行時間。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "背痛之外，會陰感覺也變了｜復盤重點",
      "points": [
        "新的會陰與膀胱症狀是重要警訊，肢體功能相對保留也需評估。",
        "不能用單一不明確檢查抹除病史警訊，需持續釐清。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b39",
    "bed": "04A",
    "nurse": "佳穎",
    "name": "陳先生",
    "short": "發燒背痛，現在腳也軟",
    "who": "65 歲 · 發燒背痛，現在腳也軟",
    "baseline": "65 歲，糖尿病與近期菌血症，持續背痛後出現新下肢無力；未有脊椎手術或植入物。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "IDSA 2015｜Native Vertebral Osteomyelitis",
        "url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/"
      }
    ],
    "call": "醫師，{bed} 原本只是背痛，今晚起床時腿突然撐不住。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「原本只是背痛，今晚起床時腿突然撐不住。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "要把哪個急症放進鑑別？",
        "rationale": "感染背景加新缺損需要及時評估，不能只當作全身虛弱。",
        "references": [
          {
            "title": "IDSA 2015｜Native Vertebral Osteomyelitis",
            "url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/",
            "scope": "支持原發性脊椎感染的影像、培養與神經缺損時緊急處理；不直接涵蓋植入物相關感染；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估脊椎感染與壓迫等原因，記錄神經並立即聯絡脊椎／感染團隊",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "退燒後再看能不能走",
            "grade": "bad",
            "min": 4,
            "why": "退燒反應不能排除壓迫性病變。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "先安排復健測試，確認是肌力不夠",
            "grade": "ok",
            "min": 3,
            "why": "新缺損未釐清前不宜以復健測試代替急症評估。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊擔心感染合併神經壓迫，如何安排採檢與處理？",
        "rationale": "神經受損與不穩定會影響是否可等培養；本題需即時專科處理。",
        "references": [
          {
            "title": "IDSA 2015｜Native Vertebral Osteomyelitis",
            "url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/",
            "scope": "支持原發性脊椎感染的影像、培養與神經缺損時緊急處理；不直接涵蓋植入物相關感染；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即協調影像、必要採檢及手術／抗菌評估，不因等組織培養延誤神經急症",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "一定等病灶切片結果再開始任何處理",
            "grade": "bad",
            "min": 4,
            "why": "有神經危險時，不宜把完整病原確認作為所有處理前提。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只追血液感染，忽略局部神經變化",
            "grade": "ok",
            "min": 3,
            "why": "全身感染與局部壓迫可能並存。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "發燒背痛，現在腳也軟｜復盤重點",
      "points": [
        "感染背景加新缺損需要及時評估，不能只當作全身虛弱。",
        "神經受損與不穩定會影響是否可等培養；本題需即時專科處理。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b40",
    "bed": "04B",
    "nurse": "怡君",
    "name": "黃女士",
    "short": "椎間盤感染疑慮，但現在穩定",
    "who": "57 歲 · 椎間盤感染疑慮，但現在穩定",
    "baseline": "57 歲，無植入物，影像疑原發性脊椎感染，無神經缺損或循環不穩，尚未取得病原。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "IDSA 2015｜Native Vertebral Osteomyelitis",
        "url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/"
      }
    ],
    "call": "醫師，{bed} 影像報告來了，大家問要先用藥還是先採檢。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「影像報告來了，大家問要先用藥還是先採檢。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "穩定狀態下怎麼協調？",
        "rationale": "穩定無缺損的情境與有敗血症或神經壓迫不同，病原診斷有助後續治療。",
        "references": [
          {
            "title": "IDSA 2015｜Native Vertebral Osteomyelitis",
            "url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/",
            "scope": "支持原發性脊椎感染的影像、培養與神經缺損時緊急處理；不直接涵蓋植入物相關感染；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "與感染／脊椎團隊規劃培養與適當病灶採檢，再個別決定抗菌時機",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "和神經惡化患者完全採同一等待策略",
            "grade": "bad",
            "min": 4,
            "why": "有無不穩定或缺損會改變處理急迫性。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "所有患者一律先給同一抗菌組合再說",
            "grade": "ok",
            "min": 3,
            "why": "病原取得與個別治療時機需要情境判斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "等候期間突然出現無力與血壓下降，該怎麼變更？",
        "rationale": "原計畫基於穩定條件，條件改變就必須重新決策。",
        "references": [
          {
            "title": "IDSA 2015｜Native Vertebral Osteomyelitis",
            "url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/",
            "scope": "支持原發性脊椎感染的影像、培養與神經缺損時緊急處理；不直接涵蓋植入物相關感染；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即重評並升級急症處理，更新團隊，不沿用原先等待計畫",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "原先決定等切片，就必須等完",
            "grade": "bad",
            "min": 4,
            "why": "固定遵守過時計畫可能造成延誤。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只追加一次抽血後照舊",
            "grade": "ok",
            "min": 3,
            "why": "新缺損與不穩定需要即時臨床與團隊回應。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "椎間盤感染疑慮，但現在穩定｜復盤重點",
      "points": [
        "穩定無缺損的情境與有敗血症或神經壓迫不同，病原診斷有助後續治療。",
        "原計畫基於穩定條件，條件改變就必須重新決策。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b41",
    "bed": "04C",
    "nurse": "小雯",
    "name": "王先生",
    "short": "手笨腳慢，今天突然退步",
    "who": "70 歲 · 手笨腳慢，今天突然退步",
    "baseline": "70 歲，長期頸椎退化與手部精細動作下降，今天步態及握力明顯惡化，沒有新外傷。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE CG50｜成人住院病況惡化",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 家屬說本來慢慢退，今天卻連扣鈕扣都做不到。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬說本來慢慢退，今天卻連扣鈕扣都做不到。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "應如何處理「慢性」背景？",
        "rationale": "慢性退化不能解釋所有急變；本題需以新功能差異安排評估。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "以新功能下降重新定位並求援，評估脊髓及其他急性病因與影像",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "既然已有退化診斷，就不用重做神經檢查",
            "grade": "bad",
            "min": 4,
            "why": "已有診斷不代表每次惡化都能沿用原解釋。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "直接按年齡推定不適合治療",
            "grade": "ok",
            "min": 3,
            "why": "需要個別病況與意願評估，不能單憑年齡結案。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "專科評估與影像尚待完成，應交班什麼？",
        "rationale": "資訊與安全安排可在診斷未定時先完成，不需等正式名稱。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "交代功能基準、今次變化、影像待辦與再評估責任，避免不安全活動",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只寫頸椎退化照舊",
            "grade": "bad",
            "min": 4,
            "why": "會漏掉這次新惡化與尚未完成的工作。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "先鼓勵大幅活動頸部試試看",
            "grade": "ok",
            "min": 3,
            "why": "尚未釐清神經惡化原因時，活動需依安全評估。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "手笨腳慢，今天突然退步｜復盤重點",
      "points": [
        "慢性退化不能解釋所有急變；本題需以新功能差異安排評估。",
        "資訊與安全安排可在診斷未定時先完成，不需等正式名稱。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b42",
    "bed": "06A",
    "nurse": "佳穎",
    "name": "林女士",
    "short": "Tap test 沒改善，就一定不是 NPH？",
    "who": "75 歲 · Tap test 沒改善，就一定不是 NPH？",
    "baseline": "75 歲，步態、認知與排尿問題及影像疑 iNPH；一次 tap test 後未見明顯立即改善。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "日本 iNPH 指引第三版 2021",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/"
      }
    ],
    "call": "醫師，{bed} 家屬想知道是不是這次沒變好就不用追了。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬想知道是不是這次沒變好就不用追了。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "怎麼解讀一次陰性反應？",
        "rationale": "tap test 有限制，需放在完整臨床與影像脈絡中解讀。",
        "references": [
          {
            "title": "日本 iNPH 指引第三版 2021",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/",
            "scope": "支持 iNPH 綜合評估、tap test 的限制及分流適應症討論；只連結原文，未重製其圖表，也不以個別症狀保證療效；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "不單靠一次未改善排除，核對評估方法、時點、影像與鑑別",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "陰性就百分之百排除 iNPH",
            "grade": "bad",
            "min": 4,
            "why": "一次測試不能提供這樣的絕對保證。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "有三種症狀就直接確診 iNPH",
            "grade": "ok",
            "min": 3,
            "why": "症狀也可能有其他原因，需綜合診斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "下一步如何與家屬討論？",
        "rationale": "是否分流應建立在個別風險效益與期待，而不是只追求測試陽性。",
        "references": [
          {
            "title": "日本 iNPH 指引第三版 2021",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/",
            "scope": "支持 iNPH 綜合評估、tap test 的限制及分流適應症討論；只連結原文，未重製其圖表，也不以個別症狀保證療效；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請專科整合功能目標、影像、共病與檢查結果，討論追蹤或進一步評估",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "為證明能治，直接承諾手術後認知全部恢復",
            "grade": "bad",
            "min": 4,
            "why": "目前資料不能保證每個領域恢復。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "完全不解釋測試限制，只說回家等",
            "grade": "ok",
            "min": 3,
            "why": "家屬需要理解目前結論與後續計畫。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "Tap test 沒改善，就一定不是 NPH？｜復盤重點",
      "points": [
        "tap test 有限制，需放在完整臨床與影像脈絡中解讀。",
        "是否分流應建立在個別風險效益與期待，而不是只追求測試陽性。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b43",
    "bed": "06B",
    "nurse": "怡君",
    "name": "陳先生",
    "short": "NPH 家屬期待「做了就回到以前」",
    "who": "79 歲 · NPH 家屬期待「做了就回到以前」",
    "baseline": "79 歲，疑 iNPH 評估中，合併退化性認知問題；家屬希望手術後不再需要照顧。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "日本 iNPH 指引第三版 2021",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/"
      }
    ],
    "call": "醫師，{bed} 他們說只要能恢復十年前的樣子，什麼都願意做。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他們說只要能恢復十年前的樣子，什麼都願意做。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "應如何設定治療期待？",
        "rationale": "不同功能的變化與共病需個別討論，不能把分流當全面回復保證。",
        "references": [
          {
            "title": "日本 iNPH 指引第三版 2021",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/",
            "scope": "支持 iNPH 綜合評估、tap test 的限制及分流適應症討論；只連結原文，未重製其圖表，也不以個別症狀保證療效；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "分別討論步態、認知及排尿目標與不確定性，釐清共病與病人意願",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只要影像符合就保證三項都改善",
            "grade": "bad",
            "min": 4,
            "why": "影像不等同每項功能一定可逆。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "年紀大就直接拒絕所有評估",
            "grade": "ok",
            "min": 3,
            "why": "年齡只是整體評估的一部分。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "病人本人較在意安全走到廁所，下一步？",
        "rationale": "可衡量且與本人有關的目標有助共同決策與追蹤。",
        "references": [
          {
            "title": "日本 iNPH 指引第三版 2021",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/",
            "scope": "支持 iNPH 綜合評估、tap test 的限制及分流適應症討論；只連結原文，未重製其圖表，也不以個別症狀保證療效；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "把病人重視的功能列入可評估目標，和團隊討論利益與風險",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "以家屬期待為唯一目標即可",
            "grade": "bad",
            "min": 4,
            "why": "有決策能力的病人意願應納入。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只記影像，不追蹤功能改變",
            "grade": "ok",
            "min": 3,
            "why": "缺少功能基準會讓後續效益難以判斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "NPH 家屬期待「做了就回到以前」｜復盤重點",
      "points": [
        "不同功能的變化與共病需個別討論，不能把分流當全面回復保證。",
        "可衡量且與本人有關的目標有助共同決策與追蹤。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b44",
    "bed": "06C",
    "nurse": "小雯",
    "name": "黃女士",
    "short": "脊椎術後傷口有液體，也開始腳麻",
    "who": "62 歲 · 脊椎術後傷口有液體，也開始腳麻",
    "baseline": "62 歲，脊椎手術後，傷口滲液增加與新腳麻；發燒情況尚待確認。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Belgian Society of Neurosurgery 2024｜術後硬膜外血腫共識",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/"
      }
    ],
    "call": "醫師，{bed} 敷料比下午濕，病人說腳的感覺也不一樣。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「敷料比下午濕，病人說腳的感覺也不一樣。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "床邊先看什麼？",
        "rationale": "新神經變化需急評估，不能將所有滲液先歸為正常術後現象。",
        "references": [
          {
            "title": "Belgian Society of Neurosurgery 2024｜術後硬膜外血腫共識",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察及新缺損立即評估；並非所有術後疼痛都代表血腫；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "重新核對神經基準、傷口、生命徵象與用藥，立即通知手術團隊",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先換乾敷料，等下一班看有沒有再濕",
            "grade": "bad",
            "min": 4,
            "why": "傷口處理不能取代新缺損評估。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "沒有高燒就不需要通知",
            "grade": "ok",
            "min": 3,
            "why": "神經或傷口併發症不一定以高燒表現。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊安排檢查，怎麼留下可追蹤資料？",
        "rationale": "結構化資料有助鑑別出血、感染或其他術後問題，不由滲液外觀單獨確診。",
        "references": [
          {
            "title": "Belgian Society of Neurosurgery 2024｜術後硬膜外血腫共識",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察及新缺損立即評估；並非所有術後疼痛都代表血腫；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "記錄滲液變化、神經時間軸、處理及影像／採檢待辦責任",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只寫傷口不好看",
            "grade": "bad",
            "min": 4,
            "why": "缺少可比較描述與神經資料。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "自行由傷口外觀選定所有抗菌與手術策略",
            "grade": "ok",
            "min": 3,
            "why": "策略需結合檢查與手術團隊判斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "脊椎術後傷口有液體，也開始腳麻｜復盤重點",
      "points": [
        "新神經變化需急評估，不能將所有滲液先歸為正常術後現象。",
        "結構化資料有助鑑別出血、感染或其他術後問題，不由滲液外觀單獨確診。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b45",
    "bed": "07A",
    "nurse": "佳穎",
    "name": "王先生",
    "short": "頸部術後聲音變了，呼吸有雜音",
    "who": "58 歲 · 頸部術後聲音變了，呼吸有雜音",
    "baseline": "58 歲，頸椎前路手術後，頸部腫脹增加，聲音與呼吸出現新變化。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Neurocritical Care Society｜ENLS 神經急症與氣道資源",
        "url": "https://www.neurocriticalcare.org/NCS-Learning-Center/ENLS/Protocols"
      }
    ],
    "call": "醫師，{bed} 他說喉嚨越來越緊，現在呼吸聲跟剛才不一樣。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他說喉嚨越來越緊，現在呼吸聲跟剛才不一樣。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "第一個優先順序？",
        "rationale": "術後頸部腫脹與呼吸變化可能威脅氣道，影像不應延誤安全支持。",
        "references": [
          {
            "title": "Neurocritical Care Society｜ENLS 神經急症與氣道資源",
            "url": "https://www.neurocriticalcare.org/NCS-Learning-Center/ENLS/Protocols",
            "scope": "支持神經急症初期 ABC 與團隊支援原則；未將本遊戲變成插管或侵入操作教學；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即請氣道與手術團隊支援，評估通氣氧合與頸部，準備依急症流程處理",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先排常規 CT，等回來才通知麻醉",
            "grade": "bad",
            "min": 4,
            "why": "可能在等待與轉送中失去氣道安全。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "血氧目前還可就先觀察一小時",
            "grade": "ok",
            "min": 3,
            "why": "血氧數字不能單獨排除正在進展的氣道問題。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "支援已到，R2 怎麼配合？",
        "rationale": "清楚資訊與責任分工可協助急症處理；遊戲不提供切開或插管步驟。",
        "references": [
          {
            "title": "Neurocritical Care Society｜ENLS 神經急症與氣道資源",
            "url": "https://www.neurocriticalcare.org/NCS-Learning-Center/ENLS/Protocols",
            "scope": "支持神經急症初期 ABC 與團隊支援原則；未將本遊戲變成插管或侵入操作教學；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "提供術式、變化時間、藥物與監測資料，明確分工並依團隊處理",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "自行離開找病歷，現場不用交代",
            "grade": "bad",
            "min": 4,
            "why": "需維持現場監測與明確承接，資料可請同事協助。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只等病人完全不能呼吸才開始準備",
            "grade": "ok",
            "min": 3,
            "why": "急症支援應在明顯惡化前到位。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "頸部術後聲音變了，呼吸有雜音｜復盤重點",
      "points": [
        "術後頸部腫脹與呼吸變化可能威脅氣道，影像不應延誤安全支持。",
        "清楚資訊與責任分工可協助急症處理；遊戲不提供切開或插管步驟。"
      ]
    },
    "states": {
      "start": {
        "hr": 115,
        "bp": [
          136,
          82
        ],
        "spo2": 91,
        "mind": "清醒，呼吸吃力",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 115,
        "bp": [
          136,
          82
        ],
        "spo2": 91,
        "mind": "清醒，呼吸吃力",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 115,
        "bp": [
          136,
          82
        ],
        "spo2": 91,
        "mind": "清醒，呼吸吃力",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 115,
        "bp": [
          136,
          82
        ],
        "spo2": 91,
        "mind": "清醒，呼吸吃力",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b46",
    "bed": "07B",
    "nurse": "怡君",
    "name": "林女士",
    "short": "開顱後突然喘，不能只說焦慮",
    "who": "68 歲 · 開顱後突然喘，不能只說焦慮",
    "baseline": "68 歲，開顱術後數日，突然呼吸困難、心搏加快與低血氧；近期活動少。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG158｜DVT 與 PE 診斷處理",
        "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 他剛說胸口悶，現在越來越喘。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他剛說胸口悶，現在越來越喘。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "怎麼安排初步處理？",
        "rationale": "需要先確認生理穩定性，再按疑慮安排檢查，不能由焦慮或術後背景結案。",
        "references": [
          {
            "title": "NICE NG158｜DVT 與 PE 診斷處理",
            "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations",
            "scope": "支持疑似 VTE 的風險與影像評估；近期顱內出血／神外手術須由團隊另衡量抗凝出血風險，不能自動套用藥物路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即評估 ABC 與循環、求援，將 PE 與其他急性心肺原因列入鑑別",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先用鎮靜測試是不是焦慮",
            "grade": "bad",
            "min": 4,
            "why": "急性低血氧尚未釐清，鎮靜可能增加風險。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只有腿腫才值得考慮 PE",
            "grade": "ok",
            "min": 3,
            "why": "沒有腿部表現不能單獨排除 PE。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊高度懷疑 PE，但剛做過顱內手術，下一步？",
        "rationale": "VTE 與顱內出血風險需共同考量，不能自動套用一般患者同一方案。",
        "references": [
          {
            "title": "NICE NG158｜DVT 與 PE 診斷處理",
            "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations",
            "scope": "支持疑似 VTE 的風險與影像評估；近期顱內出血／神外手術須由團隊另衡量抗凝出血風險，不能自動套用藥物路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "同步協調診斷與治療團隊，明確衡量抗凝／其他策略的出血風險",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "不管顱內風險直接套用固定治療",
            "grade": "bad",
            "min": 4,
            "why": "近期手術會影響治療取捨，需要專科討論。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "因怕出血就不再做任何診斷或支持",
            "grade": "ok",
            "min": 3,
            "why": "治療受限仍需明確診斷、支持與替代策略評估。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "開顱後突然喘，不能只說焦慮｜復盤重點",
      "points": [
        "需要先確認生理穩定性，再按疑慮安排檢查，不能由焦慮或術後背景結案。",
        "VTE 與顱內出血風險需共同考量，不能自動套用一般患者同一方案。"
      ]
    },
    "states": {
      "start": {
        "hr": 124,
        "bp": [
          136,
          82
        ],
        "spo2": 85,
        "mind": "清醒，明顯呼吸困難",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 124,
        "bp": [
          136,
          82
        ],
        "spo2": 85,
        "mind": "清醒，明顯呼吸困難",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 124,
        "bp": [
          136,
          82
        ],
        "spo2": 85,
        "mind": "清醒，明顯呼吸困難",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 124,
        "bp": [
          136,
          82
        ],
        "spo2": 85,
        "mind": "清醒，明顯呼吸困難",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b47",
    "bed": "07C",
    "nurse": "小雯",
    "name": "陳先生",
    "short": "小腿腫，剛出過腦出血又怎麼辦",
    "who": "73 歲 · 小腿腫，剛出過腦出血又怎麼辦",
    "baseline": "73 歲，腦出血恢復期新單側腿腫痛，呼吸循環穩定；是否 DVT 尚未確認。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG158｜DVT 與 PE 診斷處理",
        "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 腿比另一邊腫，他問能不能揉一揉。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「腿比另一邊腫，他問能不能揉一揉。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "先怎麼安排？",
        "rationale": "腿腫有多種原因，需結合風險與檢查；近期腦出血使後續治療須個別化。",
        "references": [
          {
            "title": "NICE NG158｜DVT 與 PE 診斷處理",
            "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations",
            "scope": "支持疑似 VTE 的風險與影像評估；近期顱內出血／神外手術須由團隊另衡量抗凝出血風險，不能自動套用藥物路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估症狀、VTE 風險及出血背景，依流程安排適當影像與專科討論",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "先用按摩是否改善作診斷",
            "grade": "bad",
            "min": 4,
            "why": "按摩反應不是可靠的診斷策略。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只因近期腦出血就不評估血栓",
            "grade": "ok",
            "min": 3,
            "why": "治療風險不等於可忽略診斷。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "影像確認近端 DVT，現在怎麼協調？",
        "rationale": "處置需具體討論抗凝可否使用與替代選項，不應永久自動禁止或固定給藥。",
        "references": [
          {
            "title": "NICE NG158｜DVT 與 PE 診斷處理",
            "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations",
            "scope": "支持疑似 VTE 的風險與影像評估；近期顱內出血／神外手術須由團隊另衡量抗凝出血風險，不能自動套用藥物路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請相關團隊整合腦出血狀態、血栓風險及可行治療與追蹤計畫",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "任何 DVT 一律固定同一抗凝方案",
            "grade": "bad",
            "min": 4,
            "why": "顱內病史與當下狀態會改變風險效益。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "不方便抗凝就不必交代追蹤",
            "grade": "ok",
            "min": 3,
            "why": "治療受限更需要清楚風險、計畫與承接。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "小腿腫，剛出過腦出血又怎麼辦｜復盤重點",
      "points": [
        "腿腫有多種原因，需結合風險與檢查；近期腦出血使後續治療須個別化。",
        "處置需具體討論抗凝可否使用與替代選項，不應永久自動禁止或固定給藥。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b48",
    "bed": "08B",
    "nurse": "佳穎",
    "name": "黃女士",
    "short": "半夜躁動，別急著貼譫妄標籤",
    "who": "81 歲 · 半夜躁動，別急著貼譫妄標籤",
    "baseline": "81 歲，神外住院中，今夜注意力波動、拔管動作；交班可認人。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE CG103｜譫妄評估與處理",
        "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations"
      }
    ],
    "call": "醫師，{bed} 他一直要下床，家屬說晚上本來就比較亂。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他一直要下床，家屬說晚上本來就比較亂。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "先做哪組評估？",
        "rationale": "譫妄是臨床表現，仍須找可處理的原因，神外急症不可漏掉。",
        "references": [
          {
            "title": "NICE CG103｜譫妄評估與處理",
            "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations",
            "scope": "支持急性波動性認知變化尋找誘因及多措施照護；先排除神外急症，不能將譫妄當成病因已明的結論；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "先排查新神經、氧合、血糖、疼痛與尿滯留等誘因，保護安全並重新定向",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "家屬說常如此，直接當原本失智",
            "grade": "bad",
            "min": 4,
            "why": "新的變化仍應與基準核對。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "先固定約束加鎮靜，不做原因評估",
            "grade": "ok",
            "min": 3,
            "why": "安全措施需個別化，不能取代尋找原因與非藥物處理。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "未發現立即神外警訊，團隊評估為譫妄，怎麼接續？",
        "rationale": "多措施照護與重新評估可持續降低風險，不以暫時安靜當唯一終點。",
        "references": [
          {
            "title": "NICE CG103｜譫妄評估與處理",
            "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations",
            "scope": "支持急性波動性認知變化尋找誘因及多措施照護；先排除神外急症，不能將譫妄當成病因已明的結論；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "依個別誘因處理，改善環境與感官支持，持續觀察並交接",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "睡著就代表原因已解除",
            "grade": "bad",
            "min": 4,
            "why": "鎮靜或疲累不等於譫妄誘因被處理。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只用單一標籤，不記錄日夜差異",
            "grade": "ok",
            "min": 3,
            "why": "波動與處理反應是重要追蹤資訊。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "半夜躁動，別急著貼譫妄標籤｜復盤重點",
      "points": [
        "譫妄是臨床表現，仍須找可處理的原因，神外急症不可漏掉。",
        "多措施照護與重新評估可持續降低風險，不以暫時安靜當唯一終點。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b49",
    "bed": "08C",
    "nurse": "怡君",
    "name": "王先生",
    "short": "腰椎術後解不出尿，只有藥物影響？",
    "who": "56 歲 · 腰椎術後解不出尿，只有藥物影響？",
    "baseline": "56 歲，腰椎手術後無法排尿，接受 opioid 止痛；需核對會陰感覺與雙腿基準。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Belgian Society of Neurosurgery 2024｜術後硬膜外血腫共識",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/"
      }
    ],
    "call": "醫師，{bed} 他說想尿卻尿不出來，有人說止痛藥常會這樣。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他說想尿卻尿不出來，有人說止痛藥常會這樣。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "應如何評估藥物解釋？",
        "rationale": "尿滯留可能多因素，術後新神經變化不能直接歸因用藥。",
        "references": [
          {
            "title": "Belgian Society of Neurosurgery 2024｜術後硬膜外血腫共識",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察及新缺損立即評估；並非所有術後疼痛都代表血腫；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "同時評估膀胱、神經功能、傷口與用藥，確認是否有新紅旗再決定計畫",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只停止痛藥等尿出來",
            "grade": "bad",
            "min": 4,
            "why": "可能延誤有新神經問題的患者。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只看雙腿能動便不問會陰與排尿感覺",
            "grade": "ok",
            "min": 3,
            "why": "局部與自主功能也需要比較。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "發現新會陰麻木，下一步？",
        "rationale": "新增紅旗改變急迫性，不能沿用單純藥物副作用計畫。",
        "references": [
          {
            "title": "Belgian Society of Neurosurgery 2024｜術後硬膜外血腫共識",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11456791/",
            "scope": "支持脊椎術後結構化神經觀察及新缺損立即評估；並非所有術後疼痛都代表血腫；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即通知手術團隊，按疑壓迫等急症安排評估與影像",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "先完成導尿，等白班再說",
            "grade": "bad",
            "min": 4,
            "why": "膀胱處理不代替神經急症評估。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "再試幾次排尿確認才通報",
            "grade": "ok",
            "min": 3,
            "why": "已有新神經警訊，不需等更嚴重再求援。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "腰椎術後解不出尿，只有藥物影響？｜復盤重點",
      "points": [
        "尿滯留可能多因素，術後新神經變化不能直接歸因用藥。",
        "新增紅旗改變急迫性，不能沿用單純藥物副作用計畫。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b50",
    "bed": "11B",
    "nurse": "小雯",
    "name": "林女士",
    "short": "新中風病人喝水一直咳",
    "who": "64 歲 · 新中風病人喝水一直咳",
    "baseline": "64 歲，神外與中風團隊共同照護，新缺損後尚未完成吞嚥篩檢；家屬自行餵水。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG128｜急性中風辨識與初期處理",
        "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 她喝一口就咳，家屬想讓她再試幾次。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「她喝一口就咳，家屬想讓她再試幾次。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "現在先怎麼做？",
        "rationale": "急性神經變化後，吞嚥需先按流程確認，不能以反覆試水替代。",
        "references": [
          {
            "title": "NICE NG128｜急性中風辨識與初期處理",
            "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations",
            "scope": "支持新神經缺損快速評估、血糖、影像及吞嚥安全；術後再灌流資格須專科個別判斷，不能直接套用一般路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "停止未經評估的口服，檢視呼吸與吸入風險並安排吞嚥安全評估",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "換粗吸管，繼續測試",
            "grade": "bad",
            "min": 4,
            "why": "器具改變不能取代安全評估。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "會說話就代表吞嚥一定安全",
            "grade": "ok",
            "min": 3,
            "why": "語言能力與吞嚥功能不是同一判準。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "等待評估時，藥物與水分怎麼辦？",
        "rationale": "避免吸入與持續治療都需要計畫，不是單純禁食後放著。",
        "references": [
          {
            "title": "NICE NG128｜急性中風辨識與初期處理",
            "url": "https://www.nice.org.uk/guidance/ng128/chapter/recommendations",
            "scope": "支持新神經缺損快速評估、血糖、影像及吞嚥安全；術後再灌流資格須專科個別判斷，不能直接套用一般路徑；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "請團隊規劃可行路徑及水分營養，交代口服限制與復評條件",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "全部藥與水都無限期停掉",
            "grade": "bad",
            "min": 4,
            "why": "需確認必要藥物與水分營養的替代安排。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "藥磨碎混水給，便不需吞嚥確認",
            "grade": "ok",
            "min": 3,
            "why": "磨碎與改劑型須評估藥物及安全性，不能自動視為可行。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "新中風病人喝水一直咳｜復盤重點",
      "points": [
        "急性神經變化後，吞嚥需先按流程確認，不能以反覆試水替代。",
        "避免吸入與持續治療都需要計畫，不是單純禁食後放著。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b51",
    "bed": "11C",
    "nurse": "佳穎",
    "name": "陳先生",
    "short": "腦轉移病人新無力，仍要找可逆因素",
    "who": "60 歲 · 腦轉移病人新無力，仍要找可逆因素",
    "baseline": "60 歲，已知腦轉移，原可持杖走動，今日單側無力與頭痛增加；有治療計畫。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG99｜腦腫瘤支持照護與追蹤",
        "url": "https://www.nice.org.uk/guidance/ng99/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 家屬說癌症本來就會變差，問還有沒有必要檢查。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬說癌症本來就會變差，問還有沒有必要檢查。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "第一個判斷應該是什麼？",
        "rationale": "癌症診斷不等於所有新症狀都不可處理，也不能跳過臨床評估。",
        "references": [
          {
            "title": "NICE NG99｜腦腫瘤支持照護與追蹤",
            "url": "https://www.nice.org.uk/guidance/ng99/chapter/recommendations",
            "scope": "支持腦腫瘤多專科與支持照護及症狀變化再評估；不由單一腫瘤病史推定預後或手術適應症；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "以新神經變化重新評估，整合腫瘤、水腫、出血、發作等鑑別及病人目標",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "轉移就表示所有變化都無法改善",
            "grade": "bad",
            "min": 4,
            "why": "仍可能有可處理因素，需依目標與病況決定。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只按原止痛計畫，不做神經基準比較",
            "grade": "ok",
            "min": 3,
            "why": "新功能下降與原疼痛計畫是不同問題。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊擬調整支持與後續治療，怎麼溝通？",
        "rationale": "支持照護與疾病治療可並行，避免全好或全不治的二分法。",
        "references": [
          {
            "title": "NICE NG99｜腦腫瘤支持照護與追蹤",
            "url": "https://www.nice.org.uk/guidance/ng99/chapter/recommendations",
            "scope": "支持腦腫瘤多專科與支持照護及症狀變化再評估；不由單一腫瘤病史推定預後或手術適應症；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "說明目前可處理因素、限制與待確認事項，請病人參與並交接",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只要開始支持照護就不再討論其他治療",
            "grade": "bad",
            "min": 4,
            "why": "支持照護不等同全面停止適當治療。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "用單張影像保證恢復所有功能",
            "grade": "ok",
            "min": 3,
            "why": "功能與預後需綜合評估，不能直接保證。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "腦轉移病人新無力，仍要找可逆因素｜復盤重點",
      "points": [
        "癌症診斷不等於所有新症狀都不可處理，也不能跳過臨床評估。",
        "支持照護與疾病治療可並行，避免全好或全不治的二分法。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b52",
    "bed": "04A",
    "nurse": "怡君",
    "name": "黃女士",
    "short": "類固醇後口渴頻尿，先看什麼",
    "who": "62 歲 · 類固醇後口渴頻尿，先看什麼",
    "baseline": "62 歲，腦瘤水腫治療中使用類固醇，現口渴、頻尿與血糖顯著升高，意識較前疲倦。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE CG50｜成人住院病況惡化",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 家屬以為腫瘤又壓到，病人一直要喝水。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬以為腫瘤又壓到，病人一直要喝水。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "如何避免只用顱內病因解釋？",
        "rationale": "神外病人的新症狀也可能有全身與藥物因素，需整合而不是單一歸因。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "同步評估神經與代謝、容量及用藥，將高血糖相關急症列入鑑別並求援",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "有腦瘤就只安排頭部影像",
            "grade": "bad",
            "min": 4,
            "why": "可能漏掉需要即時處理的代謝異常。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "認為類固醇副作用正常，等療程結束",
            "grade": "ok",
            "min": 3,
            "why": "副作用是否安全仍取決於症狀與嚴重度。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊處理血糖並評估類固醇計畫，應怎麼交接？",
        "rationale": "控糖與腦水腫治療的取捨需要協調，不自行中斷必要療程。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "記錄症狀、血糖趨勢、用藥與監測責任，類固醇調整由團隊整合",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "因血糖高直接永久停類固醇",
            "grade": "bad",
            "min": 4,
            "why": "可能影響原治療或腎上腺安全，需個別計畫。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "血糖一次回落就取消後續監測",
            "grade": "ok",
            "min": 3,
            "why": "藥物與疾病影響可能持續，需按計畫追蹤。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "類固醇後口渴頻尿，先看什麼｜復盤重點",
      "points": [
        "神外病人的新症狀也可能有全身與藥物因素，需整合而不是單一歸因。",
        "控糖與腦水腫治療的取捨需要協調，不自行中斷必要療程。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b53",
    "bed": "04B",
    "nurse": "小雯",
    "name": "王先生",
    "short": "開顱傷口紅腫，病人說頭更痛",
    "who": "53 歲 · 開顱傷口紅腫，病人說頭更痛",
    "baseline": "53 歲，開顱術後返院，傷口紅腫且頭痛增加，發燒與神經狀態待核對。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
        "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/"
      }
    ],
    "call": "醫師，{bed} 敷料有新滲液，家屬問是不是只換藥就好。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「敷料有新滲液，家屬問是不是只換藥就好。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "現在先做什麼？",
        "rationale": "術後感染可能需較深部評估；傷口外觀不能單獨決定嚴重度。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持設備感染評估與培養限制；機械性分流異常須神外評估，本來源不單獨決定分流閥設定或設備操作；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估全身與神經、傷口深度疑慮及手術資訊，立即請神外檢視",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只開外用藥就不必神經檢查",
            "grade": "bad",
            "min": 4,
            "why": "頭痛或神經變化可能提供重要線索。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "傷口不大就不必問手術與植入物",
            "grade": "ok",
            "min": 3,
            "why": "手術與設備會影響風險與後續策略。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊安排影像與採檢，下一步如何協調？",
        "rationale": "檢體需依疑慮選擇，表面結果不能完整代表顱內或深部狀態。",
        "references": [
          {
            "title": "IDSA 2017｜Healthcare-Associated Ventriculitis and Meningitis",
            "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
            "scope": "支持設備感染評估與培養限制；機械性分流異常須神外評估，本來源不單獨決定分流閥設定或設備操作；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "依專科計畫確認合適檢體、治療與結果追蹤，不以表面拭子代替所有判斷",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只依表面培養陰性就排除感染",
            "grade": "bad",
            "min": 4,
            "why": "表面陰性不能回答所有深部問題。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "每種術後感染都先當同一細菌處理",
            "grade": "ok",
            "min": 3,
            "why": "病原與治療需結合手術、菌相與檢查結果。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "開顱傷口紅腫，病人說頭更痛｜復盤重點",
      "points": [
        "術後感染可能需較深部評估；傷口外觀不能單獨決定嚴重度。",
        "檢體需依疑慮選擇，表面結果不能完整代表顱內或深部狀態。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b54",
    "bed": "04C",
    "nurse": "佳穎",
    "name": "林女士",
    "short": "DNR 病人正在發作，該不該處理",
    "who": "74 歲 · DNR 病人正在發作，該不該處理",
    "baseline": "74 歲，神外住院，有不施行心肺復甦紀錄，但既定計畫仍治療可逆急症與不適。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "AHRQ TeamSTEPPS｜溝通與責任交接",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      },
      {
        "title": "NICE NG217｜重積、反覆與持續發作",
        "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
      }
    ],
    "call": "醫師，{bed} 有人看到 DNR，就問是不是不用叫醫師了。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「有人看到 DNR，就問是不是不用叫醫師了。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "先如何釐清？",
        "rationale": "不施行 CPR 的決定不自動等於不治療發作或不提供舒適支持。",
        "references": [
          {
            "title": "NICE NG217｜重積、反覆與持續發作",
            "url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
            "scope": "支持持續或反覆發作的緊急處理與個別計畫；本題不提供抗發作藥劑量；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "AHRQ TeamSTEPPS｜溝通與責任交接",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持清楚交接、待辦與承接確認；不能當作特定疾病治療指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "立即評估與處理當下發作及安全需求，同時核對 DNR 與其他照護目標",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只要 DNR 就完全不做急症評估",
            "grade": "bad",
            "min": 4,
            "why": "把單一限制誤當全部照護限制會漏掉適當處理。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "無視所有既定意願一律全面侵入處置",
            "grade": "ok",
            "min": 3,
            "why": "也不應跳過已確認的限制與病人意願。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊已控制發作，接著怎麼做？",
        "rationale": "模糊標籤應轉成可執行的個別照護安排，避免下一班再誤解。",
        "references": [
          {
            "title": "AHRQ TeamSTEPPS｜溝通與責任交接",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持清楚交接、待辦與承接確認；不能當作特定疾病治療指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "明確交代哪些治療仍適用、哪些受限與症狀計畫，確認接收者",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只寫 DNR 三字即可",
            "grade": "bad",
            "min": 4,
            "why": "接班者仍可能不知道具體計畫。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "將這次急症反應當作病人已撤回意願",
            "grade": "ok",
            "min": 3,
            "why": "治療可逆急症不代表原意願自動失效。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "DNR 病人正在發作，該不該處理｜復盤重點",
      "points": [
        "不施行 CPR 的決定不自動等於不治療發作或不提供舒適支持。",
        "模糊標籤應轉成可執行的個別照護安排，避免下一班再誤解。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b55",
    "bed": "06A",
    "nurse": "怡君",
    "name": "陳先生",
    "short": "末期膠母細胞瘤，家屬怕他在受苦",
    "who": "69 歲 · 末期膠母細胞瘤，家屬怕他在受苦",
    "baseline": "69 歲，反覆進展 GBM，已由多專科評估進入臨終期；病人先前明確選擇舒適照護並有症狀計畫，家屬已理解。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG31｜成人臨終照護",
        "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 他呼吸變得不規則，家屬擔心是不是我們什麼都沒做。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他呼吸變得不規則，家屬擔心是不是我們什麼都沒做。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "最合適的床邊回應？",
        "rationale": "臨終照護仍是主動照護，應評估症狀與不確定性，不能以不再治癒當作不處理。",
        "references": [
          {
            "title": "NICE NG31｜成人臨終照護",
            "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations",
            "scope": "僅適用已由團隊評估進入生命末期且有個別照護計畫的成人；不以此判定新急症無救，須保留不確定性與重評估；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估是否有痛苦或可處理誘因，按既定舒適計畫處理並陪伴說明",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "既然末期就不需再看病人",
            "grade": "bad",
            "min": 4,
            "why": "舒適與安全仍需主動評估與回應。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "用一次不規則呼吸就保證幾分鐘內死亡",
            "grade": "ok",
            "min": 3,
            "why": "單一徵象不能精確預測時間。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "依目標照護後病人其後於情境中死亡，如何復盤？",
        "rationale": "本案病程預先設定為臨終，不把正確照護與一定存活畫等號。",
        "references": [
          {
            "title": "NICE NG31｜成人臨終照護",
            "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations",
            "scope": "僅適用已由團隊評估進入生命末期且有個別照護計畫的成人；不以此判定新急症無救，須保留不確定性與重評估；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "記錄舒適度、意願執行、家屬支持與團隊承接，死亡不等同選錯",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "依已確認的舒適照護計畫處理並陪伴；病人其後於虛構情境中死亡。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "因死亡就判定所有處置都不正確",
            "grade": "bad",
            "min": 4,
            "why": "結局不是唯一決策品質指標。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "為了遊戲分數自動推翻已確認目標",
            "grade": "ok",
            "min": 3,
            "why": "不應用分數取代病人意願與個別計畫。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": true,
    "results": {
      "care": "依已確認的舒適照護計畫處理並陪伴；病人其後於虛構情境中死亡。"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "末期膠母細胞瘤，家屬怕他在受苦｜復盤重點",
      "points": [
        "臨終照護仍是主動照護，應評估症狀與不確定性，不能以不再治癒當作不處理。",
        "本案病程預先設定為臨終，不把正確照護與一定存活畫等號。",
        "結局與決策品質分開評估；本病程為預先編寫，不是隨機死亡懲罰。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "依既定照護計畫接續；結果見復盤",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b56",
    "bed": "06B",
    "nurse": "小雯",
    "name": "黃女士",
    "short": "嚴重再出血後，照護目標已確認",
    "who": "82 歲 · 嚴重再出血後，照護目標已確認",
    "baseline": "82 歲，嚴重再發腦出血，經一段時間多專科評估與共同決策後轉舒適照護；非初次急診預後判定。今晚有呼吸不適。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG31｜成人臨終照護",
        "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 家屬希望他舒服，但看他喘又很緊張。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬希望他舒服，但看他喘又很緊張。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "此刻的優先工作？",
        "rationale": "已確認舒適目標仍需評估與積極緩解症狀，不單看監視器追求數字。",
        "references": [
          {
            "title": "NICE NG31｜成人臨終照護",
            "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations",
            "scope": "僅適用已由團隊評估進入生命末期且有個別照護計畫的成人；不以此判定新急症無救，須保留不確定性與重評估；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估呼吸不適及可處理原因，依既定目標提供症狀支持並聯絡團隊",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "舒適照護代表不再處理喘",
            "grade": "bad",
            "min": 4,
            "why": "呼吸不適仍是需要照護的症狀。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "直接按年齡告訴家屬不必再問",
            "grade": "ok",
            "min": 3,
            "why": "照護目標來自個別評估與意願，不應只用年齡解釋。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "家屬問是否還要追每一項抽血，如何討論？",
        "rationale": "檢查要與病人目標及可改變的處理連結，不是全部做或全部不做。",
        "references": [
          {
            "title": "NICE NG31｜成人臨終照護",
            "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations",
            "scope": "僅適用已由團隊評估進入生命末期且有個別照護計畫的成人；不以此判定新急症無救，須保留不確定性與重評估；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估檢查是否能改善目前目標下的照護，清楚說明利益負擔並共同確認",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "依已確認的舒適照護計畫處理並陪伴；病人其後於虛構情境中死亡。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "所有檢查都必須做以證明有盡力",
            "grade": "bad",
            "min": 4,
            "why": "未必有益的負擔不等於照護品質。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "既然不追抽血，也不必追舒適度",
            "grade": "ok",
            "min": 3,
            "why": "減少無益檢查不代表停止症狀評估。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": true,
    "results": {
      "care": "依已確認的舒適照護計畫處理並陪伴；病人其後於虛構情境中死亡。"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "嚴重再出血後，照護目標已確認｜復盤重點",
      "points": [
        "已確認舒適目標仍需評估與積極緩解症狀，不單看監視器追求數字。",
        "檢查要與病人目標及可改變的處理連結，不是全部做或全部不做。",
        "結局與決策品質分開評估；本病程為預先編寫，不是隨機死亡懲罰。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "依既定照護計畫接續；結果見復盤",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b57",
    "bed": "06C",
    "nurse": "佳穎",
    "name": "王先生",
    "short": "腦轉移臨終期，家屬擔心沒打點滴",
    "who": "71 歲 · 腦轉移臨終期，家屬擔心沒打點滴",
    "baseline": "71 歲，進展性腦轉移，團隊已評估臨終並有病人偏好的舒適計畫；吞嚥困難，口腔乾燥。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE NG31｜成人臨終照護",
        "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 家屬說沒有點滴會不會讓他更難受。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬說沒有點滴會不會讓他更難受。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "應如何開始討論？",
        "rationale": "人工補水與口腔舒適需個別評估，不能把任何一種做法說成普遍有益或有害。",
        "references": [
          {
            "title": "NICE NG31｜成人臨終照護",
            "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations",
            "scope": "僅適用已由團隊評估進入生命末期且有個別照護計畫的成人；不以此判定新急症無救，須保留不確定性與重評估；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "評估口渴、口腔與吞嚥，說明補水利益負擔及個別試行／回評可能",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "臨終一律大量補液",
            "grade": "bad",
            "min": 4,
            "why": "可能有負擔，不能不評估即套用。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "完全不解釋，只說臨終不能給水",
            "grade": "ok",
            "min": 3,
            "why": "過度絕對化，也忽略家屬疑慮與個別需求。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "病人其後在情境中離世，這床的完成標準是什麼？",
        "rationale": "無法治癒時仍可完成有品質的照護，本案不靠答錯觸發死亡。",
        "references": [
          {
            "title": "NICE NG31｜成人臨終照護",
            "url": "https://www.nice.org.uk/guidance/ng31/chapter/recommendations",
            "scope": "僅適用已由團隊評估進入生命末期且有個別照護計畫的成人；不以此判定新急症無救，須保留不確定性與重評估；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "確認意願、症狀照護與家屬支持及依法依院規後續承接",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "依已確認的舒適照護計畫處理並陪伴；病人其後於虛構情境中死亡。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "必須存活才算正確完成",
            "grade": "bad",
            "min": 4,
            "why": "會把疾病終點錯誤等同決策失敗。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "死亡後不需團隊交接",
            "grade": "ok",
            "min": 3,
            "why": "家屬支持與後續流程仍需要明確承接。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": true,
    "results": {
      "care": "依已確認的舒適照護計畫處理並陪伴；病人其後於虛構情境中死亡。"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "腦轉移臨終期，家屬擔心沒打點滴｜復盤重點",
      "points": [
        "人工補水與口腔舒適需個別評估，不能把任何一種做法說成普遍有益或有害。",
        "無法治癒時仍可完成有品質的照護，本案不靠答錯觸發死亡。",
        "結局與決策品質分開評估；本病程為預先編寫，不是隨機死亡懲罰。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "依既定照護計畫接續；結果見復盤",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b58",
    "bed": "07A",
    "nurse": "怡君",
    "name": "林女士",
    "short": "重度腦出血第一晚，別急著說一定沒救",
    "who": "77 歲 · 重度腦出血第一晚，別急著說一定沒救",
    "baseline": "77 歲，初次嚴重腦出血，受鎮靜與急性病況影響，家屬詢問單次分數能否決定預後；尚未完成專科綜合評估。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "Canadian Stroke Best Practices｜腦出血急性處理",
        "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage"
      },
      {
        "title": "Neurocritical Care 2024｜成人 ICH 神經預後評估指引",
        "url": "https://link.springer.com/article/10.1007/s12028-023-01854-7"
      }
    ],
    "call": "醫師，{bed} 他們問是不是分數很差就不用再治療了。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「他們問是不是分數很差就不用再治療了。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "對預後詢問如何回應？",
        "rationale": "急性期分數與藥物影響需放進整體病況，不適合單靠一個數值作不可逆決定。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜腦出血急性處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持急性腦出血影像、監測、抗凝風險與專科評估；本題不指定逆轉藥物、手術或血壓目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "Neurocritical Care 2024｜成人 ICH 神經預後評估指引",
            "url": "https://link.springer.com/article/10.1007/s12028-023-01854-7",
            "scope": "支持不以單一臨床變數或分數單獨做 ICH 預後諮詢；不意味所有患者都應採相同治療強度。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "說明嚴重性與當下不確定性，先完成支持與專科評估，不用單一分數決定",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "分數很差就直接宣告一定無法恢復",
            "grade": "bad",
            "min": 4,
            "why": "單一分數不足以作這種保證。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "為避免家屬難過就保證一定恢復",
            "grade": "ok",
            "min": 3,
            "why": "隱藏嚴重性同樣無助共同決策。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "接下來如何建立討論？",
        "rationale": "有時程與資訊的持續討論能避免倉促推論，不代表無限延後必要決策。",
        "references": [
          {
            "title": "Canadian Stroke Best Practices｜腦出血急性處理",
            "url": "https://www.strokebestpractices.ca/recommendations/management-of-intracerebral-hemorrhage/emergency-management-of-intracerebral-hemorrhage",
            "scope": "支持急性腦出血影像、監測、抗凝風險與專科評估；本題不指定逆轉藥物、手術或血壓目標；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          },
          {
            "title": "Neurocritical Care 2024｜成人 ICH 神經預後評估指引",
            "url": "https://link.springer.com/article/10.1007/s12028-023-01854-7",
            "scope": "支持不以單一臨床變數或分數單獨做 ICH 預後諮詢；不意味所有患者都應採相同治療強度。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "安排多專科、病人價值與家屬溝通，記錄觀察與重新評估計畫",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "先把 DNR 當成必然選項要求簽署",
            "grade": "bad",
            "min": 4,
            "why": "急性嚴重不等於可以替病人決定所有限制。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只給數字，不解釋限制與接續安排",
            "grade": "ok",
            "min": 3,
            "why": "資料需要脈絡與可執行的計畫。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "重度腦出血第一晚，別急著說一定沒救｜復盤重點",
      "points": [
        "急性期分數與藥物影響需放進整體病況，不適合單靠一個數值作不可逆決定。",
        "有時程與資訊的持續討論能避免倉促推論，不代表無限延後必要決策。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b59",
    "bed": "07B",
    "nurse": "小雯",
    "name": "陳先生",
    "short": "壓迫處理了，腳卻沒有立刻恢復",
    "who": "66 歲 · 壓迫處理了，腳卻沒有立刻恢復",
    "baseline": "66 歲，癌症脊髓壓迫已由團隊處理，新一班評估雙腿仍嚴重無力；目前無新惡化，持續照護中。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "NICE CG50｜成人住院病況惡化",
        "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations"
      }
    ],
    "call": "醫師，{bed} 家屬說不是做了處置，為什麼還不能走？",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「家屬說不是做了處置，為什麼還不能走？」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "如何先確認狀況？",
        "rationale": "未立刻恢復可能有不同原因，需先區分持續缺損與新的病況改變。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "比較處理前後神經與時間，評估是否新惡化或併發症，再向治療團隊核對",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "只因已處理就保證明天會走",
            "grade": "bad",
            "min": 4,
            "why": "處理不保證功能完全或立即恢復。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "無恢復就自動認定先前處置錯誤",
            "grade": "ok",
            "min": 3,
            "why": "需整合病程與評估，不能只由結局倒推。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "團隊確認目前無新急症，接續怎麼安排？",
        "rationale": "處置後仍有功能照護需求，沒有立即改善不等於無事可做。",
        "references": [
          {
            "title": "NICE CG50｜成人住院病況惡化",
            "url": "https://www.nice.org.uk/guidance/cg50/chapter/recommendations",
            "scope": "支持因臨床疑慮與生理變化啟動評估、監測及升級照護；不提供特定神外術式的完整診療規則；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "誠實說明功能不確定性，規劃復健、膀胱與壓傷等支持及追蹤",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "完成重評與支持照護交接，病人仍有嚴重功能障礙。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "不能走就取消所有照護目標",
            "grade": "bad",
            "min": 4,
            "why": "可轉向具體功能與生活品質目標。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "只追影像，不再追病人功能",
            "grade": "ok",
            "min": 3,
            "why": "影像與功能照護都需要接續。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": true,
    "results": {
      "care": "完成重評與支持照護交接，病人仍有嚴重功能障礙。"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "壓迫處理了，腳卻沒有立刻恢復｜復盤重點",
      "points": [
        "未立刻恢復可能有不同原因，需先區分持續缺損與新的病況改變。",
        "處置後仍有功能照護需求，沒有立即改善不等於無事可做。",
        "結局與決策品質分開評估；本病程為預先編寫，不是隨機死亡懲罰。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "依既定照護計畫接續；結果見復盤",
        "head": "團隊接手",
        "calm": false
      }
    }
  },
  {
    "id": "b60",
    "bed": "07C",
    "nurse": "佳穎",
    "name": "黃女士",
    "short": "新發作後恢復，卻漏了回報的變化",
    "who": "38 歲 · 新發作後恢復，卻漏了回報的變化",
    "baseline": "38 歲，顱內病灶患者，短發作後恢復；床邊不同同事各記到一段事件，時間與恢復狀態說法不同。",
    "support": "資深醫師：「先核對本題條件與變化，再說你的疑慮、需要的支援及下一步。」",
    "examInspiration": "原創國際來源延伸病例，無已核實對應國考題號；難度未經實測校準，仍待神外醫師審閱。",
    "sources": [
      {
        "title": "AHRQ TeamSTEPPS｜溝通與責任交接",
        "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html"
      }
    ],
    "call": "醫師，{bed} 有人說一分鐘，有人說五分鐘，中間到底有沒有醒也不確定。",
    "again": "醫師，{bed} 仍需確認病況與計畫，請到床邊共同評估。",
    "phone": "先沿用交班，我稍後再看",
    "callWhy": "有新問題或照護疑慮，需要重新評估與確認。",
    "intro": "護理師：「有人說一分鐘，有人說五分鐘，中間到底有沒有醒也不確定。」",
    "introLate": "護理師：「目前問題仍未釐清，請重新評估。」",
    "late": "worse",
    "extra": "head",
    "extraOk": [
      "團隊接手"
    ],
    "extraWarn": [
      "需結合題幹評估"
    ],
    "steps": {
      "first": {
        "ask": "如何整理互相不一致的資訊？",
        "rationale": "可用資訊應整合並保留不確定性，不能為求完整編造一致時間。",
        "references": [
          {
            "title": "AHRQ TeamSTEPPS｜溝通與責任交接",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持清楚交接、待辦與承接確認；不能當作特定疾病治療指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "分別核對目擊者與紀錄，標示已知與不確定部分，同步重評病人",
            "grade": "best",
            "min": 3,
            "next": "plan",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "assessment",
            "state": "assessed"
          },
          {
            "id": "alt1",
            "text": "直接選最短時間以免過度處理",
            "grade": "bad",
            "min": 4,
            "why": "可能低估事件且不忠於資料。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "資訊沒完全一致就暫停所有臨床回應",
            "grade": "ok",
            "min": 3,
            "why": "重評與必要支持不需等紀錄完全一致。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      },
      "plan": {
        "ask": "與接收團隊交接應怎麼說？",
        "rationale": "交班可包含不確定性，但須指出怎樣接續核實與處理。",
        "references": [
          {
            "title": "AHRQ TeamSTEPPS｜溝通與責任交接",
            "url": "https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",
            "scope": "支持清楚交接、待辦與承接確認；不能當作特定疾病治療指引；題目為原創情境，先後取捨須依個案與院內流程確認，尚待神外醫師審閱。"
          }
        ],
        "options": [
          {
            "id": "preferred",
            "text": "清楚交代不確定時間範圍、現在狀態、已做處理與下一步確認責任",
            "grade": "best",
            "min": 3,
            "next": "done",
            "say": "你把這一步的評估與安排交給團隊，持續追蹤。",
            "skill": "handover",
            "state": "managed",
            "outcome": "care"
          },
          {
            "id": "alt1",
            "text": "只寫發作已停，其他省略",
            "grade": "bad",
            "min": 4,
            "why": "會漏掉可能影響後續策略的恢復與時間疑慮。",
            "say": "團隊請你重新核對目前情境。"
          },
          {
            "id": "alt2",
            "text": "把推測時間寫成精確事實",
            "grade": "ok",
            "min": 3,
            "why": "會使後續團隊建立在錯誤確定性上。",
            "say": "先確認這個選擇的限制。"
          }
        ]
      }
    },
    "unfavorable": false,
    "results": {
      "care": "完成評估與照護交接，後續仍依團隊計畫追蹤"
    },
    "warn": {
      "state": "worse",
      "line": "團隊提醒：重新評估目前優先順序。",
      "log": "需要重新釐清病況與照護計畫"
    },
    "fail": {
      "title": "團隊接手，一起回顧",
      "text": "本段先暫停，資深醫師與團隊接手；錯誤次數不是病人死亡機率，請對照依據再練習。"
    },
    "labs": {
      "rows": [
        [
          "本案檢驗",
          "依題幹已提供資料",
          "—",
          "其他未提供，不代表正常"
        ]
      ],
      "note": "本題未提供完整檢驗套組；不可將未提供資料視為正常，應依病況由團隊安排。"
    },
    "card": {
      "title": "新發作後恢復，卻漏了回報的變化｜復盤重點",
      "points": [
        "可用資訊應整合並保留不確定性，不能為求完整編造一致時間。",
        "交班可包含不確定性，但須指出怎樣接續核實與處理。"
      ]
    },
    "states": {
      "start": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "assessed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "worse": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "需結合題幹評估",
        "calm": false
      },
      "managed": {
        "hr": 88,
        "bp": [
          136,
          82
        ],
        "spo2": 97,
        "mind": "以題幹與重新評估的神經狀態為準",
        "head": "團隊接手",
        "calm": false
      }
    }
  }
];

// Retained for compatibility with the upstream engine; these cases do not trigger CPR.
export const CPR = { presses: 30, slowest: 100, fastest: 120, maxGap: 2.5 };
