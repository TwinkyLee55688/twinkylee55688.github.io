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
  }
];

// Retained for compatibility with the upstream engine; these cases do not trigger CPR.
export const CPR = { presses: 30, slowest: 100, fastest: 120, maxGap: 2.5 };
