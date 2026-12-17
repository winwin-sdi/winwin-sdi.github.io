/* 삼성SDI 상생협력 프로그램 — 콘텐츠 데이터
   문구를 고칠 때는 이 파일만 수정하면 된다. 화면 그리기는 render.js 가 담당한다.
   * 값은 HTML 이므로 <strong>, <br> 등을 쓸 수 있다. (신뢰할 수 있는 내부 콘텐츠 전용)
   * 카드 = head(아이콘·제목·부제) + parts(desc 설명 / box 박스 / tags 하단 태그 / raw 기타) */
window.CONTENT = {
  sections: [
    {
      id: "sec02",
      cls: "sec bg2",
      blocks: [
        {
          t: "banner",
          accent: "#2563eb",
          icon: "dollar",
          text: "협력사 자금 유동성 강화 — 저금리 대출·조기 지급·2·3차 연계 지원"
        },
        {
          t: "label",
          text: "02 금융지원"
        },
        {
          t: "chap",
          num: "2",
          title: "금융지원",
          desc: "상생협력펀드, 대금지급조건개선, 상생결제제도, 나이스윙크를 통해 협력사의 안정적인 경영환경을 조성합니다.",
          tags: ["상생협력펀드", "대금지급조건개선", "상생결제제도", "나이스윙크"]
        },
        {
          t: "group",
          cls: "pg2 mb",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3\"/></svg>",
                title: "상생협력펀드",
                sub: "안정적 운영자금 확보",
                key: { v: "2.14%p 대출이자 감면", l: "IBK기업은행 · 우리은행" }
              },
              parts: [
                {
                  t: "desc",
                  html: "삼성SDI와 금융기관 간 「삼성SDI협력기업 금융지원을 위한 협약」을 체결하여 삼성SDI 협력사의 대출금리를 일부 감면해 주는 금융지원 프로그램"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: [
                    "<strong>금융기관:</strong> IBK기업은행, 우리은행",
                    "<strong>지원대상:</strong> 공정거래협약사",
                    "<strong>지원기간:</strong> 1년 (심사 후 최대 5년 가능)",
                    "<strong>대출이자 감면이율:</strong> 2.14%p"
                  ]
                },
                {
                  t: "box",
                  title: "지원한도 (단위: 억원)",
                  html: "<table class=\"tbl eq\"> <thead><tr><th>구분</th><th>합계</th><th>기본</th><th>상생프로그램 참여</th><th>SSP</th></tr></thead> <tbody> <tr><td>1차사</td><td><strong>40</strong></td><td>20</td><td>10</td><td>10</td></tr> <tr><td>2차사</td><td><strong>15</strong></td><td>10</td><td>5</td><td>-</td></tr> <tr><td>3차사</td><td><strong>10</strong></td><td>10</td><td>-</td><td>-</td></tr> </tbody> </table>"
                },
                {
                  t: "box",
                  title: "대출 조건",
                  plain: true,
                  items: [
                    "① 공정거래협약 체결 필수, 미체결 시 만기도래 시점 상환",
                    "② 1차사는 상생결제 또는 대금지급 모니터링 참여 필수"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>신청</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>은행접수</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>SDI검토</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">4</div>은행심사</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">5</div>대출진행</div> </div> <p style=\"font-size:.72rem;color:var(--g500);margin-top:.45rem\">* 신청: IBK기업은행/우리은행 전국 영업점 (상시)</p>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    },
                    {
                      text: "3차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v4l3 3\"/></svg>",
                title: "대금지급조건개선",
                sub: "신속한 대금 지급으로 유동성 향상",
                key: { v: "월 3회 마감", l: "마감 후 10일 이내, 100% 현금(성) 지급" }
              },
              parts: [
                {
                  t: "desc",
                  html: "중소 협력사 자금 유동성 향상을 도모하여 경영안정화를 목적으로 대금지급 마감은 월 3회 운영하고 결제수단은 100% 현금(성)으로 지급"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: [
                    "<strong>마감횟수:</strong> 월 3회 마감",
                    "<strong>지급기일:</strong> 마감 후 10일 이내 지급",
                    "100% 현금(성) 결제",
                    "2011년 5월부터 시행 중"
                  ]
                },
                {
                  t: "box",
                  title: "지급 흐름",
                  html: "<div class=\"flow\"><span class=\"fs\">대금지급 마감<br>(월 3회)</span><span class=\"fa\">➜</span><span class=\"fs\">마감 후<br>10일 이내</span><span class=\"fa\">➜</span><span class=\"fs\">현금(성) 지급<br>(100%)</span></div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차 (중소협력사)"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"1\" y=\"4\" width=\"22\" height=\"16\" rx=\"2\" ry=\"2\"/><line x1=\"1\" y1=\"10\" x2=\"23\" y2=\"10\"/></svg>",
                title: "상생결제제도",
                sub: "2·3차 협력사 대금 안정성 보장",
                key: { v: "2·3차 협력사까지", l: "안전한 대금회수, 금융비용 절감" }
              },
              parts: [
                {
                  t: "desc",
                  html: "2·3차 중소 협력사의 대금회수 안정성 확보를 위하여 상생결제 시스템을 통해 결제대금을 지급하고, 1차사로 지급된 금액 중 일정 비율을 2·3차사로 연계 지급하는 방식"
                },
                {
                  t: "box",
                  title: "상생결제 참여 협력사 혜택",
                  html: "<ul class=\"pbl\"> <li><strong>1차 협력사:</strong> 환출이자, 예금이자 및 법인세 감면</li> <li><strong>2·3차 협력사:</strong> 안정적 대금회수 및 금융비용 절감</li> </ul> <a href=\"https://youtu.be/IZddwLo5Au4?si=dPgdRwwPeZ3c0XWm\" target=\"_blank\" rel=\"noopener\" style=\" display:inline-flex;align-items:center;gap:.45rem; margin-top:.75rem; padding:.45rem .9rem; background:linear-gradient(135deg,rgba(255,0,0,.15),rgba(255,0,0,.08)); border:1.5px solid rgba(255,80,80,.45); border-radius:10px; color:#ff6b6b; font-size:.8rem;font-weight:600; text-decoration:none; transition:all .3s ease; \" onmouseenter=\"this.style.background='linear-gradient(135deg,rgba(255,0,0,.28),rgba(255,0,0,.15))';this.style.borderColor='rgba(255,80,80,.8)';this.style.transform='translateY(-2px)';this.style.boxShadow='0 6px 20px rgba(255,0,0,.25)'\" onmouseleave=\"this.style.background='linear-gradient(135deg,rgba(255,0,0,.15),rgba(255,0,0,.08))';this.style.borderColor='rgba(255,80,80,.45)';this.style.transform='translateY(0)';this.style.boxShadow='none'\" > <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"#ff4444\"><path d=\"M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z\"/></svg> 상생결제제도 설명 동영상 보기 </a>"
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차",
                  items: ["신청: 상생결제 상품약정 체결 (우리·기업·국민은행)", "IBK상생결제론 / 우리상생파트너론 / KB상생결제론"]
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/><path d=\"M7 8h.01M12 8h.01M17 8h.01\"/></svg>",
                title: "나이스윙크",
                sub: "동반성장 업무 지원 통합 플랫폼",
                key: { v: "통합 플랫폼 1개", l: "현금결제 모니터링 · 공정거래협약 · VOP 접수 · 경영지원" }
              },
              parts: [
                {
                  t: "desc",
                  html: "SDI와 1~2차, 3차 협력사 간 동반성장 업무 및 안정적인 대금 회수를 지원하는 나이스윙크 플랫폼 도입 운영"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: ["현금결제 모니터링 전산화", "공정거래협약 체결", "동반성장 VOP 접수 채널", "경영지원 컨설팅"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "현금결제 모니터링 프로세스",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>① 계산서<br>정보수집<br>(국세청)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>② 결제<br>정보수집<br>(은행)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>③ 매핑/<br>데이터 전송</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">4</div>④ 통계화<br>데이터 기반<br>모니터링</div> </div> <p style=\"font-size:.72rem;color:var(--g500);margin-top:.45rem\">* 기존 프로세스에 따라 자율적 결제 이행</p>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sec03",
      cls: "sec",
      blocks: [
        {
          t: "banner",
          accent: "#2563eb",
          icon: "trend",
          text: "컨설팅·스마트공장·성과공유 — 협력사 종합 경쟁력 업그레이드"
        },
        {
          t: "label",
          text: "03 역량향상지원"
        },
        {
          t: "chap",
          num: "3",
          title: "역량향상지원",
          desc: "혁신테마 컨설팅, 경영테마 컨설팅, 상생형 스마트공장, 성과공유제도를 통해 협력사의 종합 경쟁력을 강화합니다.",
          tags: ["혁신테마 컨설팅", "경영테마 컨설팅", "상생형 스마트공장", "성과공유제도"]
        },
        {
          t: "group",
          cls: "pg2 mb",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"M21 21l-4.35-4.35\"/><path d=\"M8 11h6M11 8v6\"/></svg>",
                title: "혁신테마 컨설팅",
                sub: "현장 중심의 맞춤형 혁신 컨설팅",
                key: { v: "7개 컨설팅 테마", l: "상시 신청 · 상반기 1~5월, 하반기 7~10월 과제 진행" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사 종합 경쟁력 향상을 위해 삼성SDI의 혁신활동 전문가로 구성된 상생협력지원단이 테마별 혁신 컨설팅을 제공합니다. (상시 신청)"
                },
                {
                  t: "box",
                  title: "7개 컨설팅 테마",
                  plain: true,
                  items: [
                    "<strong>① 제조 생산성 혁신:</strong> 생산(5S3정), 설비(8계통), 물류(SCM)",
                    "<strong>② 원가 절감형 과제:</strong> 질적 개선을 위한 VE혁신 과제",
                    "<strong>③ 품질 혁신:</strong> 고질 품질문제 원인 분석 및 개선안 도출",
                    "<strong>④ 개발:</strong> 개발 프로세스 정립, 설계 표준화, 부품 공용화",
                    "<strong>⑤ IP 특허:</strong> 특허 조사/분석, 경쟁사/난제 기술 분야 특허 대응",
                    "<strong>⑥ PI:</strong> 전사 업무 W/Flow 구축, R&amp;R 및 G/Zone 개선",
                    "<strong>⑦ 커뮤니케이션:</strong> 소셜미디어 전략, CEO PI"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "컨설팅 일정",
                  items: ["<strong>상반기:</strong> 1~5월 과제 진행", "<strong>하반기:</strong> 7~10월 과제 진행"]
                },
                {
                  t: "raw",
                  html: "<div class=\"pdf-embed\" data-dir=\"docs/innovation-intro\" data-n=\"16\" data-p=\"1\"><div class=\"pv-stage\"><img src=\"docs/innovation-intro/p01.jpg\" alt=\"혁신활동 소개 자료 1쪽\" onclick=\"pdfZoom(this)\" title=\"클릭하면 크게 봅니다\"></div><div class=\"pv-bar\"><button type=\"button\" class=\"pv-b\" onclick=\"pdfNav(this,-1)\">‹ 이전</button><span class=\"pv-c\">표지</span><button type=\"button\" class=\"pv-b\" onclick=\"pdfNav(this,1)\">다음 ›</button></div></div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\" ry=\"2\"/><path d=\"M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16\"/></svg>",
                title: "경영테마 컨설팅",
                sub: "삼성SDI 퇴임 임원의 경영 노하우 전수",
                key: { v: "월 1회 이상 컨설팅", l: "퇴임 임원 · 3~11월 정기 과제 · SSP 회원사 대상" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사의 종합 경쟁력 강화에 도움을 주고자 풍부한 경영 Know-How를 갖춘 당사 퇴임 임원 1~2년 차로 구성된 상생협력컨설팅을 운영"
                },
                {
                  t: "box",
                  title: "컨설팅 분야",
                  items: [
                    "<strong>범위:</strong> 경영관리, 개발, 품질, 영업/마케팅, 인사 등",
                    "<strong>방식:</strong> 정기 과제 (각 사별 주제 선정 후 3~11월 활동)",
                    "<strong>경영 특강:</strong> 각 사별 요청에 따른 임직원 대상 특강"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차 (6단계)",
                  items: [
                    "① 컨설팅 공지: 매년 2월 및 7월 메일 공지 (SSP 회원사 대상)",
                    "② 협력사 신청/접수: 신청서 작성 후 회신",
                    "③ SDI 내부 검토: 희망사 경영진 의지 및 주제 적합성 판단",
                    "④ 지원 대상 확정: 배정 컨설턴트 의견 반영",
                    "⑤ 협력사 및 컨설턴트 면담: 주제 및 진행 방향 협의",
                    "⑥ 컨설팅 활동: 최소 1회/월 사전 선정된 주제 관련 진행"
                  ]
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "SSP 회원사",
                      cls: "a"
                    },
                    {
                      text: "일부 일반 협력사",
                      cls: "a"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2 mb",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 20a2 2 0 002 2h16a2 2 0 002-2V8l-7 5V8l-7 5V4a2 2 0 00-2-2H4a2 2 0 00-2 2z\"/><path d=\"M17 18h1M12 18h1M7 18h1\"/></svg>",
                title: "상생형 스마트공장",
                sub: "제조 현장의 디지털 전환 지원",
                key: { v: "6종 시스템 지원", l: "MES · ERP · SCM · PLM · 에너지관리 · 제조자동화" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사 스마트공장 도입 및 고도화를 지원하기 위해 대·중소 상생형 스마트공장 지원사업에 참여하여 SDI 비용 및 기술 지원"
                },
                {
                  t: "box",
                  title: "지원 시스템 6종",
                  html: "<table class=\"tbl\"> <thead><tr><th>분야</th><th>내용</th></tr></thead> <tbody> <tr><td>공장운영시스템(MES)</td><td>제조현장데이터(공정·품질·설비) 집계 및 제어자동화</td></tr> <tr><td>기업자원관리(ERP)</td><td>기업의 자원을 관리(입고·생산·출하·재고 등)</td></tr> <tr><td>공급사슬관리(SCM)</td><td>수요예측, 생산계획, 공장운영 등 운영 지원</td></tr> <tr><td>제품개발지원(PLM)</td><td>제품개발 및 공정개발에 필요한 정보 지원</td></tr> <tr><td>공장에너지관리(FEMS)</td><td>에너지사용 모니터링 및 관리 제어 시스템</td></tr> <tr><td>제조자동화</td><td>저비용 고효율 제조로봇(무인운반차 등), IOT센서 접목</td></tr> </tbody> </table>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 11l3 3L22 4\"/><path d=\"M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11\"/></svg>",
                title: "상생형 스마트공장",
                sub: "지원금액 및 이용 절차",
                key: { v: "최대 1.5억원", l: "고도화 기준 · 기초·동일수준 고도화는 최대 0.6억원" }
              },
              parts: [
                {
                  t: "box",
                  title: "지원금액",
                  items: ["<strong>고도화:</strong> 최대 1.5억원", "<strong>동일수준 고도화:</strong> 최대 0.6억원", "<strong>기초:</strong> 최대 0.6억원"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>참여의향<br>전달(수시)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>사업관리시스템<br>사업계획서 제출<br>(모집공고 참조)</div> </div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21.21 15.89A10 10 0 118 2.83\"/><path d=\"M22 12A10 10 0 0012 2v10z\"/></svg>",
                title: "성과공유제도",
                sub: "공동의 성과, 공정한 공유",
                key: { v: "5단계 절차", l: "과제제안 → 목표·역할 → 표준계약 → 과제진행 → 성과공유" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사와 합의한 공동 목표를 달성할 수 있도록 SDI에서 지원하고, 그 성과를 협력사와 공유하는 계약모델로 원가절감을 포함한 공동의 협력활동에 적용되는 제도"
                },
                {
                  t: "box",
                  title: "과제 유형",
                  items: ["원가절감 할 수 있는 모든 아이디어 (개발~양산단계)", "품질, 생산성, 소재/재료, 자동화, 국산화 등"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "5단계 진행 절차",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>과제제안</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>목표 및<br>역할</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>표준계약<br>체결</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">4</div>과제진행</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">5</div>성과공유</div> </div> <p style=\"font-size:.72rem;color:var(--g500);margin-top:.45rem\">* 대·중소협력사·농어업협력재단 성과공유 종합관리시스템 활용</p>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "중소 협력사"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sec04",
      cls: "sec bg2",
      blocks: [
        {
          t: "banner",
          accent: "#2563eb",
          icon: "lock",
          text: "핵심 기술 보호 + 측정 신뢰성 확보 — 협력사 기술자산 안전 보관"
        },
        {
          t: "label",
          text: "04 기술지원 및 보호"
        },
        {
          t: "chap",
          num: "4",
          title: "기술지원 및 보호",
          desc: "기술자료 임치제도와 계측기 교정 지원을 통해 협력사의 기술자산을 안전하게 보호하고 생산 품질의 신뢰성을 높입니다.",
          tags: ["기술자료 임치제도", "계측기 교정 지원"]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0110 0v4\"/><circle cx=\"12\" cy=\"16\" r=\"1\"/></svg>",
                title: "기술자료 임치제도",
                sub: "핵심 기술정보 안전 보관",
                key: { v: "임치수수료 전액 지원", l: "신규계약 30만원 · 갱신 15만원 · 임치기간 1년" }
              },
              parts: [
                {
                  t: "desc",
                  html: "기업의 핵심 기술정보를 제3의 신뢰성 있는 기관인 대·중소기업·농어업 협력재단에 안전하게 보관해 두고, 기술 유출이 발생하였을 경우 임치물을 이용하여 해당 기술의 보유 사실을 입증하여 보호받을 수 있는 제도"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: [
                    "SDI가 사용 중인 협력사 개발 기술 자료의 임치수수료 전액 지원",
                    "<strong>신규계약:</strong> 30만원 전액 지원",
                    "<strong>갱신:</strong> 15만원 전액 지원",
                    "SDI 공동기술개발, 임치기간 1년"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차 (5단계)",
                  items: [
                    "① 기술자료 임치센터 임치물 등록",
                    "② 3자 간 체결 (협력사, SDI, 대중소협력재단)",
                    "③ 임치증 발행",
                    "④ 증빙서류 제출 (임치증, 중소기업확인서, 영수증, 입금통장사본)",
                    "⑤ 등록/갱신 비용 지급"
                  ]
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "국내외 1·2차 중소 협력사"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21.3 15.3a2.4 2.4 0 010 3.4l-2.6 2.6a2.4 2.4 0 01-3.4 0L2.7 8.7a2.4 2.4 0 010-3.4l2.6-2.6a2.4 2.4 0 013.4 0z\"/><path d=\"M14.5 12.5l2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2\"/></svg>",
                title: "계측기 교정 지원",
                sub: "측정 장비 신뢰도 향상",
                key: { v: "계측기 교정 지원", l: "삼성SDI 생산 공정에 적용한 계측 장비 대상" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사의 계측기 교정을 지원함으로써 생산설비의 신뢰성을 높이고 고품질의 제품 생산을 통해 경쟁력 제고와 경비절감에 기여"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: ["삼성SDI 생산 공정에 적용한 계측 장비에 한정하여 교정 지원", "생산설비 신뢰성 향상 → 고품질 제품 생산 → 경쟁력 제고 및 경비절감"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차",
                  items: ["교정 신청서 작성 후 제출", "신청서에 장비 정보, 교정 목적, 사용처 등 기재"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem;padding:.9rem 1rem",
                  title: "교정 신청서 양식",
                  html: "<div class=\"cal-form\"><table><colgroup><col style=\"width:6.4%\"><col style=\"width:16%\"><col style=\"width:16%\"><col style=\"width:16%\"><col style=\"width:15.6%\"><col style=\"width:6.9%\"><col style=\"width:4.75%\"><col style=\"width:15.6%\"><col style=\"width:18.1%\"><col style=\"width:28.75%\"><col style=\"width:18.9%\"><col style=\"width:30.9%\"></colgroup><tr><th class=\"ttl\" colspan=\"12\">교정 신청서</th></tr><tr><th rowspan=\"3\">신청<br>업체</th><th>회사명</th><td colspan=\"6\"></td><th>대표자</th><td></td><th>신청일자</th><td></td></tr><tr><th>주소</th><td colspan=\"6\"></td><th>신청인</th><td></td><th>직책/부서</th><td></td></tr><tr><th>회사전화</th><td></td><td></td><th colspan=\"2\">휴대전화</th><td colspan=\"2\"></td><th>E-mail</th><td></td><th>교정 희망 사업장</th><td></td></tr><tr><th colspan=\"2\">교정 SPEC 요구사항</th><td colspan=\"10\"></td></tr><tr class=\"hd\"><th>NO</th><th>품명 (한글)</th><th>품명 (영문)</th><th>모델명</th><th colspan=\"2\">기기번호</th><th colspan=\"2\">제조회사</th><th>비고 (엑세사리 등)</th><th>SDI 생산라인 (사용공정)</th><th colspan=\"2\">자산번호 (파트너사에서 관리하는 자산번호 기입)</th></tr><tr class=\"bd\"><td>1</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>2</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>3</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>4</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>5</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>6</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>7</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>8</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>9</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr><tr class=\"bd\"><td>10</td><td></td><td></td><td></td><td colspan=\"2\"></td><td colspan=\"2\"></td><td></td><td></td><td></td><td></td></tr></table></div> <p style=\"font-size:.72rem;color:#4a6fa5;margin-top:.45rem;text-align:center\"> ※ 교정 신청서 작성 후 삼성SDI 상생협력사무국에 제출 </p> <p style=\"text-align:center;margin-top:.55rem\"><a class=\"dl-btn\" href=\"files/calibration-request.xlsx\" download=\"교정 신청서.xlsx\" onclick=\"event.stopPropagation()\">⬇ 교정 신청서 양식 다운로드 (엑셀)</a></p>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1·2차 공정거래협약사"
                    },
                    {
                      text: "전략적 지원 필요 협력사",
                      cls: "a"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sec05",
      cls: "sec",
      blocks: [
        {
          t: "banner",
          accent: "#2563eb",
          icon: "scale",
          text: "ESG·공정거래·납품대금 제도 — 법적 권익과 지속가능 거래환경 구축"
        },
        {
          t: "label",
          text: "05 준법경영"
        },
        {
          t: "chap",
          num: "5",
          title: "준법경영",
          desc: "ESG 컨설팅, 표준하도급계약서, 납품대금연동제, 납품대금 조정협의제도, 기술분쟁 소송보험료 지원을 통해 협력사와의 공정거래 생태계를 구축합니다.",
          tags: ["ESG 컨설팅", "표준하도급계약서", "납품대금연동제", "납품대금 조정협의", "기술분쟁 소송보험료 지원"]
        },
        {
          t: "group",
          cls: "pg2 mb",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/></svg>",
                title: "ESG 컨설팅",
                sub: "글로벌 기준의 ESG 경영 지원",
                key: { v: "무료 컨설팅", l: "환경, 안전/보건 부문 · 현장 방문 컨설팅" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사 기업의 사회적 책임 Risk를 예방하고 ESG 지속가능경영 실천을 위하여 환경, 안전 부문 무료 컨설팅 지원"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: [
                    "<strong>대상:</strong> ESG 컨설팅 신청 및 컨설팅 필요 회사",
                    "<strong>항목:</strong> 환경, 안전/보건 부문 ESG 요구사항",
                    "<strong>방법:</strong> 외부 전문기관 및 SDI 담당자 활용 현장 방문 컨설팅",
                    "지적사항 및 개선방안 컨설팅 결과보고서 작성",
                    "외부 전문기관 연계 위험성 평가 등 무료컨설팅 연결"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>삼성SDI 상생협력<br>ESG 컨설팅 요청(수시)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>일정협의 후<br>컨설팅 실시</div> </div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"8\" y1=\"13\" x2=\"16\" y2=\"13\"/><line x1=\"8\" y1=\"17\" x2=\"12\" y2=\"17\"/></svg>",
                title: "표준하도급계약서",
                sub: "투명한 거래의 법적 기준",
                key: { v: "불공정 하도급 거래행위 예방", l: "협력사 포탈(G-SRM)에서 신규 등록·갱신 시 체결" }
              },
              parts: [
                {
                  t: "desc",
                  html: "하도급법 및 업종 특성 등을 고려하여 법 위반을 최소화하고 계약서 작성 시 편의를 제공할 목적으로 공정거래위원회에서 보급을 권장하는 표준계약서를 준용하여 체결"
                },
                {
                  t: "box",
                  title: "계약서 구성 내용",
                  items: [
                    "협력사가 원사업자와의 계약체결 과정에서 받게 되는 불이익과 분쟁발생 요소 제거",
                    "불공정 하도급 거래행위 예방을 위해 거래조건을 공정하게 설정",
                    "하도급법 등 관련 법령 및 지원제도에 부합되도록 반영하여 협력사의 법적 지위 보장 및 권익 증진"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "체결 절차",
                  items: [
                    "<strong>체결대상:</strong> 삼성SDI로부터 하도급거래 위탁을 받은 1차 협력사 (* 상생협력법상 수위탁거래의 경우도 체결 가능)",
                    "신규 협력사 등록 및 계약내용 갱신 시 체결",
                    "협력사 포탈(G-SRM) 전자서명 방식 계약"
                  ]
                },
                {
                  t: "raw",
                  html: "<div class=\"note\"><strong>안내:</strong> 삼성SDI는 동반성장문화 확산을 위해 1, 2차 협력사 간 거래에서도 표준하도급계약서 사용을 권장하고 있습니다.<br>동반성장 활성화를 위한 1차 협력사의 적극적인 참여를 바랍니다.</div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"23 6 13.5 15.5 8.5 10.5 1 18\"/><polyline points=\"17 6 23 6 23 12\"/></svg>",
                title: "납품대금연동제",
                sub: "원자재가 변동 리스크 완화",
                key: { v: "납품대금의 10% 이상", l: "주요 원재료 및 에너지 경비 기준 · 1억원 초과이고 90일 이상이면 연동약정 체결" }
              },
              parts: [
                {
                  t: "desc",
                  html: "원사업자가 제조 등을 위탁할 때 납품대금 연동내용을 계약서(약정서)에 기재하여 수급사업자에게 발급하고 그 내용에 따라 납품대금을 조정하여 지급하는 제도"
                },
                {
                  t: "box",
                  title: "납품대금연동제 정의",
                  items: [
                    "협력사가 위탁기업에 납품하는 물품등의 주요 원재료 가격 또는 주요 에너지 경비가 일정 수준 이상 변동하는 경우, 그 내용에 연동하여 납품대금을 조정하는 서면 계약(약정)을 체결",
                    "* 원재료: 납품대금의 10% 이상인 원재료를 의미 (천연재료, 화합물, 가공물, 중간재 포함)",
                    "* 에너지 경비: 납품대금의 10% 이상인 에너지 · 연료(유류/가스 등), 열(증기 등), 전기, 신·재생에너지(수소, 연료전지, 태양광 등)"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "4단계 적용 프로세스",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>1단계<br>거래유형 확인<br>(수탁·위탁거래 해당)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>2단계<br>주요 원재료 또는<br>주요 에너지 경비<br>(납품대금 10% 이상)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>3단계<br>연동약정 체결 의무<br>(1억원 초과이고 90일 이상)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">4</div>4단계<br>기준지표·조정요건<br>협의 후 연동약정 체결</div> </div> <ul class=\"pbl\" style=\"margin-top:.6rem\"> <li>단순구매·위탁판매는 수·위탁거래에서 제외</li> <li>소액계약 또는 단기계약: 연동약정 체결 의무에서 예외</li> <li>수탁기업과 위탁기업의 합의하에 미연동약정 체결 가능 (* 미연동 취지와 사유를 반드시 명기)</li> </ul>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"4\" y1=\"21\" x2=\"4\" y2=\"14\"/><line x1=\"4\" y1=\"10\" x2=\"4\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"3\"/><line x1=\"20\" y1=\"21\" x2=\"20\" y2=\"16\"/><line x1=\"20\" y1=\"12\" x2=\"20\" y2=\"3\"/><line x1=\"1\" y1=\"14\" x2=\"7\" y2=\"14\"/><line x1=\"9\" y1=\"8\" x2=\"15\" y2=\"8\"/><line x1=\"17\" y1=\"16\" x2=\"23\" y2=\"16\"/></svg>",
                title: "납품대금 조정협의제도",
                sub: "합리적 대금 조정을 위한 공식 절차",
                key: { v: "법에 근거한 조정 요청", l: "하도급법 제16조의2 · 상생협력법 제22조의2" }
              },
              parts: [
                {
                  t: "desc",
                  html: "삼성SDI와 거래하는 하도급법/상생협력법 적용 협력사는 관련 법률에 근거하여 납품대금 조정을 요청할 수 있습니다.<br><small style=\"color:var(--g500)\">* 하도급거래 공정화에 관한 법률 제16조의2 / 대중소기업 상생협력 촉진에 관한 법률 제22조의2</small>"
                },
                {
                  t: "box",
                  title: "조정협의제도 정의",
                  items: [
                    "물품등의 제조를 위탁받은 후 물품등의 공급원가가 변동되어 납품대금 조정이 불가피한 경우 위탁기업에게 조정을 신청",
                    "* 공급원가: 재료비, 노무비, 경비 등으로 물품 등을 제조하는 데 소요되는 비용"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "조정 프로세스",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>조정신청<br>(수탁→위탁기업)</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>조정개시<br>신청일로부터<br>10일 이내</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>조정성립<br>신청일로부터<br>30일 이내</div> </div> <ul class=\"pbl\" style=\"margin-top:.6rem\"> <li>10일 이내 조정 협의를 개시하지 않은 경우 → 분쟁조정 신청 가능</li> <li>30일 이내 협의에 도달하지 못하거나 협의 중단 의사를 밝힌 경우 → 분쟁조정 신청 (수탁/위탁기업 → 중기부)</li> </ul>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"M9 12l2 2 4-4\"/></svg>",
                title: "기술분쟁 소송보험료 지원",
                sub: "소송보험 보험료 지원",
                key: { v: "보험료 전액 지원", l: "정부 70% + 삼성SDI 30%" }
              },
              parts: [
                {
                  t: "desc",
                  html: "특허, 상표, 디자인, 영업비밀 관련 기술이 침해되거나 분쟁이 발생했을 때 소송에 필요한 법률비용을 보장해 주는 「중소기업 기술분쟁 소송보험」의 보험료를 지원하는 제도"
                },
                {
                  t: "box",
                  title: "제도 소개",
                  items: [
                    "<strong>소송보험:</strong> 특허·상표·디자인·영업비밀 관련 기술의 침해 또는 분쟁 발생 시 소송에 필요한 법률비용을 보장",
                    "<strong>정부 지원:</strong> 보험료의 70%를 정부가 지원하여 중소기업의 보험료 부담을 30%로 경감"
                  ]
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: [
                    "<strong>지원 대상:</strong> 1, 2차 중소 협력사",
                    "<strong>지원 방안:</strong> 협력사 부담 보험료 30%를 삼성SDI가 지원<br>(1개사당 평균 보험료 2,438,000원 중 731,400원(30%))"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>협력사<br>수요 조사</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>지원 업체<br>선정</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>대·중소·농어업협력재단에<br>지원 업체 제출</div> </div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sec06",
      cls: "sec bg2",
      blocks: [
        {
          t: "banner",
          accent: "#2563eb",
          icon: "message",
          text: "A-DAY, SSP협의회 - 함께 만드는 동반성장"
        },
        {
          t: "label",
          text: "06 소통"
        },
        {
          t: "chap",
          num: "6",
          title: "소통",
          desc: "A-DAY(Appreciation DAY), 우수제품전시회, 협력사 협의회(SSP), 양방향 소통채널, 우수협력사 시상, 구매상담회를 통해 협력사와 함께 성장합니다.",
          tags: ["A-DAY (Appreciation DAY)", "제품전시회", "협력사 협의회(SSP)", "양방향 소통채널", "우수협력사 시상", "구매상담회"]
        },
        {
          t: "group",
          cls: "pg2 mb",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"/><line x1=\"16\" y1=\"2\" x2=\"16\" y2=\"6\"/><line x1=\"8\" y1=\"2\" x2=\"8\" y2=\"6\"/><line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"/></svg>",
                title: "A-DAY",
                sub: "Appreciation DAY",
                key: { v: "연례 행사", l: "경영현황 공유, 제품전시회" }
              },
              parts: [
                {
                  t: "desc",
                  html: "<span style=\"font-size:.86em;white-space:nowrap\">삼성SDI와 협력사와의 동반성장활동 공유와 상생협력 소통의 장으로<br>제품 전시를 통한 협력사 기술 홍보</span>"
                },
                {
                  t: "box",
                  title: "행사 주요 내용",
                  steps: true,
                  items: [
                    "① 격려·시상: CEO, 외부인사(동반성장위원회 등) 격려사 및 시상",
                    "② 혁신 우수사례: 협력사 혁신 우수사례 발표",
                    "③ 추진 실적·계획: SDI 동반성장 추진 실적 및 차년 계획 발표",
                    "④ 전시: 협력사 우수제품 전시, 혁신활동 우수사례 전시",
                    "⑤ 시장 동향: 전지(xEV, ESS) 시장 동향 공유"
                  ]
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "SDI와 거래 중인 전체 협력사",
                      cls: "a"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 00-3-3.87\"/><path d=\"M16 3.13a4 4 0 010 7.75\"/></svg>",
                title: "협력사 협의회(SSP)",
                sub: "Samsung SDI Partners Association",
                key: { v: "회원사 우선 혜택", l: "지원정책 최우선 적용 · 상생협력펀드 대출한도 상향" }
              },
              parts: [
                {
                  t: "desc",
                  html: "삼성SDI 협력사 협의체인 SSP 회원사와 삼성SDI와의 긴밀한 협력관계를 추구하고, 공존공영의 정신으로 상호간 동반성장하는 건전한 발전을 도모"
                },
                {
                  t: "box",
                  title: "SSP 협의회 안내",
                  html: "<table class=\"tbl ssp\"> <thead><tr><th>구분</th><th>내용</th></tr></thead> <tbody> <tr><td><strong>가입 대상</strong></td><td>소재·부품·설비 거래 중소·중견 협력사 <span class=\"mu\">(MRO·포장재·범용품 제외)</span></td></tr> <tr><td><strong>가입 요건</strong></td><td>거래품목·금액·기간, 평가등급(종합·신용) 등 SDI 내부 심사기준 충족</td></tr> <tr><td><strong>회원사 혜택</strong></td><td>SDI 경영현황·사업방향 우선 공유 (경영자세미나, 간담회 등)<br>동반성장 지원정책 최우선 적용<br>상생협력펀드 대출한도 상향<br>창립기념일 및 경조사 지원</td></tr> <tr><td><strong>주요 활동</strong></td><td>SSP세미나 경영전망·시장전망 공유 (경영자/관리자)<br>해외 벤치마킹 투자환경 점검, 관련산업 전시회 참관 등<br>정기총회 회원사·연간계획·회비 승인 등</td></tr> </tbody> </table>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2 mb",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z\"/></svg>",
                title: "양방향 소통채널",
                sub: "상생협력 소식지 · 혁신 Letter · VOP",
                key: { v: "분기별 소식지 발행", l: "혁신 Letter · VOP 불합리 개선 채널 운영" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사와의 동반성장을 위하여 교육지원, 컨설팅, 혁신활동, 스마트공장 등 다양한 프로그램을 운영하며 G-SRM 게시판 또는 상생누리 홈페이지에서 확인"
                },
                {
                  t: "box",
                  title: "상생협력 소식지",
                  items: ["<strong>내용:</strong> 지원사업 홍보, 행사소식 등 유용한 정보", "<strong>발행:</strong> 분기별"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "혁신 Letter",
                  items: ["<strong>내용:</strong> 산업 전반의 혁신 활동 사례 및 Trend", "<strong>목적:</strong> 협력사 혁신 역량 제고 지원"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "VOP 불합리 개선",
                  items: ["<strong>명칭:</strong> Voice of Partners", "<strong>내용:</strong> 불공정거래 근절, 협력사 애로사항 청취·개선", "<strong>효과:</strong> 상호 Win-Win 동반성장 기반 구축"]
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    },
                    {
                      text: "3차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 9H4.5a2.5 2.5 0 010-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 000-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0012 0V2z\"/></svg>",
                title: "우수협력사 시상",
                sub: "동반성장 Partnership 강화",
                key: { v: "감사패 + 시상금", l: "삼성SDI A-DAY에서 시상" }
              },
              parts: [
                {
                  t: "desc",
                  html: "SDI 동반성장 활동 및 혁신활동에 적극 참여하고 상호간 경쟁력 향상에 기여한 협력사에 대한 감사를 표하고, 동반성장의 Partnership 강화로 WIN-WIN의 경영환경을 조성하기 위한 제도"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: ["<strong>시상내용:</strong> 감사패 및 시상금(시상품)", "<strong>시상시기:</strong> 삼성SDI A-DAY (Appreciation DAY)"]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "선정 절차 (4단계)",
                  html: "<div class=\"flow-infographic\"> <div class=\"fi-step\"><div class=\"fi-step-num\">1</div>시상대상<br>추천</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">2</div>추천서<br>접수/심의</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">3</div>시상대상<br>확정</div> <span class=\"fi-arrow\">›</span> <div class=\"fi-step\"><div class=\"fi-step-num\">4</div>시상</div> </div>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차 (SDI 정책에 적극 협력하고 품질·기술 경쟁력 향상에 기여한 협력사)"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2L3 6v14a2 2 0 002 2h12a2 2 0 002-2V6l-3-4z\"/><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><path d=\"M16 10a4 4 0 01-8 0\"/></svg>",
                title: "구매상담회",
                sub: "판로개척 및 기업간 상생협력",
                key: { v: "연 10회 이상 참여", l: "삼성관계사 · 외부 기관 주최 구매상담회" }
              },
              parts: [
                {
                  t: "desc",
                  html: "대·중소 협력사 구매상담회를 통하여 판로개척, 기술개발 등 기업간 상생협력을 도모"
                },
                {
                  t: "box",
                  title: "지원 내용",
                  items: [
                    "<strong>내부:</strong> 삼성관계사와 SDI 협력사 간 구매상담 매칭을 통해 협력사의 우수 제품소개 등 국내외 판로개척 도모",
                    "<strong>외부:</strong> 산업통상자원부, 중소벤처기업부 등 외부 주최 구매상담회에서 신규 협력사 발굴"
                  ]
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "일정",
                  items: ["동반성장위원회/대·중소기업·농어업협력재단, 지자체 주관", "연 10회 이상 참여"]
                },
                {
                  t: "raw",
                  html: "<div class=\"photo-grid\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1.2rem;border-radius:12px;overflow:hidden;\"> <img loading=\"lazy\" decoding=\"async\" src=\"images/purchase-meeting-1.jpg\" width=\"1013\" height=\"763\" alt=\"삼성관계사 구매상담회\" style=\"width:100%;height:220px;object-fit:cover;border-radius:10px;\"> <div style=\"display:flex;gap:.5rem;\"><img loading=\"lazy\" decoding=\"async\" src=\"images/purchase-meeting-2.jpg\" width=\"708\" height=\"534\" alt=\"구매상담회 전경\" style=\"width:100%;height:220px;object-fit:cover;border-radius:10px;\"><img loading=\"lazy\" decoding=\"async\" src=\"images/hiring-fair.jpg\" width=\"790\" height=\"658\" alt=\"채용한마당 현장\" style=\"width:50%;height:130px;object-fit:cover;border-radius:8px;flex:1;\"></div> </div>"
                },
                {
                  t: "raw",
                  html: "<p style=\"font-size:.78rem;color:var(--g500);margin-top:.5rem;text-align:center\">삼성관계사 구매상담회 현장 (좌) · 대·중소기업 구매상담회 전경 (우)</p>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    },
                    {
                      text: "미거래 포함"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sec07",
      cls: "sec",
      blocks: [
        {
          t: "banner",
          accent: "#2563eb",
          icon: "cap",
          text: "직무교육·글로벌 연수·채용 지원 — 협력사 인재와 역량의 성장"
        },
        {
          t: "label",
          text: "07 교육 채용"
        },
        {
          t: "chap",
          num: "7",
          title: "교육 채용",
          desc: "협력사 교육프로그램과 인력채용 지원을 통해 협력사의 차별화된 기술 경쟁력 확보와 구인난 해소를 지원합니다.",
          tags: ["협력사 교육프로그램", "인력채용 지원"]
        },
        {
          t: "group",
          cls: "pg2",
          cards: [
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 19.5A2.5 2.5 0 016.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z\"/><line x1=\"12\" y1=\"6\" x2=\"16\" y2=\"6\"/><line x1=\"12\" y1=\"10\" x2=\"16\" y2=\"10\"/></svg>",
                title: "협력사 교육프로그램",
                sub: "기업 및 현장 맞춤형 전문교육",
                key: { v: "6개 분야 교육", l: "프로젝트관리 · 기술/직능 · 품질관리 · 공정관리 · 연구/개발 · 공통" }
              },
              parts: [
                {
                  t: "desc",
                  html: "협력사의 차별화된 기술 경쟁력 확보를 위해 삼성SDI 국가인적자원개발컨소시엄(울산훈련원)에서 기업 및 현장 맞춤형 과정을 개발·운영하는 교육 프로그램"
                },
                {
                  t: "raw",
                  html: "<div style='display:flex;flex-direction:column;gap:12px;width:100%;min-width:0;text-align:left'><div style='display:grid;grid-template-columns:1fr 1fr;gap:14px'><div style='background:#1b3b86;border:1.5px solid #6f97ee;border-radius:16px;padding:12px 22px;text-align:left'><b style='font-size:25px'>기업별 특화과정 운영</b></div><div style='background:#1b3b86;border:1.5px solid #6f97ee;border-radius:16px;padding:12px 22px;text-align:left'><b style='font-size:25px'>AI 교육 인프라 구축</b></div></div><div style='padding:6px 4px 0;text-align:left'><div style='font-size:27px;font-weight:800;color:#fff;margin-bottom:10px'>'27년 훈련 성과 확대를 위한 산업 맞춤형 및 고숙련 아카데미 과정 역량인증 체계</div><div style='display:grid;grid-template-columns:110px repeat(6,minmax(0,1fr));grid-template-rows:auto auto 1fr 1fr 1fr auto;gap:8px'><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#dbe8ff;color:#0b1d4f;border:1px solid #dbe8ff;font-weight:800;font-size:24px;grid-row:1;grid-column:2'>프로젝트관리</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#dbe8ff;color:#0b1d4f;border:1px solid #dbe8ff;font-weight:800;font-size:24px;grid-row:1;grid-column:3'>기술/직능</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#dbe8ff;color:#0b1d4f;border:1px solid #dbe8ff;font-weight:800;font-size:24px;grid-row:1;grid-column:4'>품질관리</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#dbe8ff;color:#0b1d4f;border:1px solid #dbe8ff;font-weight:800;font-size:24px;grid-row:1;grid-column:5'>공정관리</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#dbe8ff;color:#0b1d4f;border:1px solid #dbe8ff;font-weight:800;font-size:24px;grid-row:1;grid-column:6'>연구/개발</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#dbe8ff;color:#0b1d4f;border:1px solid #dbe8ff;font-weight:800;font-size:24px;grid-row:1;grid-column:7'>공통</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#2f6bf2;border:2px solid #ffffff;font-weight:800;font-size:22px;grid-row:2;grid-column:1'>아카데미<br>과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:2px solid #6f97ee;font-weight:800;font-size:22px;grid-row:3/7;grid-column:1'>산업<br>맞춤형<br>과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#2f6bf2;border:2px solid #ffffff;font-weight:800;grid-row:2;grid-column:3'>설비관리전문가</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#2f6bf2;border:2px solid #ffffff;font-weight:800;grid-row:2;grid-column:4'>IATF16949<br>내부심사원 인정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#2f6bf2;border:2px solid #ffffff;font-weight:800;grid-row:2;grid-column:5'>VDA6.3 P3<br>내부심사원 인정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#2f6bf2;border:2px solid #ffffff;font-weight:800;grid-row:2;grid-column:6'>DMAIC 활용<br>현장문제해결</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#2f6bf2;border:2px solid #ffffff;font-weight:800;grid-row:2;grid-column:7'>ESG 추진(기본/심화)<br>Compliance(기본/실무)</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:3;grid-column:2'>프로젝트<br>관리자실무</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:3;grid-column:3'>설비관리/8계통관리<br>전지도면관리<br>기본/실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:3;grid-column:4'>IATF16949 내부심사<br>VDA6.3 내부심사<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:3;grid-column:5'>New FMEA<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:3;grid-column:6'>측정기관리<br>실무</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:4;grid-column:2'>프로젝트<br>운영관리</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:4;grid-column:3'>자동차전지 공정기술<br>이차전지 소재부품<br>PLC/공압제어/시퀀스<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:4;grid-column:4'>IATF16949 내부심사<br>VDA6.3 내부심사<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:4;grid-column:5'>현장공정관리<br>현장문제해결<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:4;grid-column:6'>IATF16949 CoreTool<br>(APQP&amp;CP/PPAP)<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:5;grid-column:2'>프로젝트<br>전략기획</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:5;grid-column:3'>자동차전지 공정기술<br>이차전지 소재부품<br>PLC/공압제어/시퀀스<br>기본과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:5;grid-column:4'>품질관리<br>기본/실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:5;grid-column:5'>현장공정관리<br>현장문제해결<br>기본과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:5;grid-column:6'>IATF16949 CoreTool<br>(FMEA/MSA/SPC)<br>실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:6;grid-column:3'>전지전자<br>금형기술 양성</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:6;grid-column:4'>검사관리<br>기본/실무/인정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:6;grid-column:6'>현업 적용을 위한<br>AI 활용 실무과정</div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:3/6;grid-column:7'><div><div style='font-weight:800;font-size:24px;margin-bottom:6px'>전 직군 공통</div><div style='font-size:19px;line-height:1.35'>ESG 추진 및 Compliance(준법경영) 교육은 직군에 관계없이 전 직급이 이수해야 하는 필수 과정<br><br><b>신입사원 입문 교육</b><br>전지전자 금형기술 양성과정 및 검사관리 기초 과정을 통해 실무 투입 전 기본 역량 확보</div></div></div><div style='display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:8px 6px;font-size:21px;line-height:1.25;color:#fff;min-width:0;word-break:keep-all;background:#1b3b86;border:1.5px solid #6f97ee;grid-row:6;grid-column:7'>신입사원<br>입문 교육</div></div></div></div>"
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "이용 절차 (4단계)",
                  items: [
                    "① 교육개설 메일: 연간 및 월별 훈련 계획 메일 및 구매 포털 공지",
                    "② 교육 입과 신청: 선착순 마감",
                    "③ 교육 입과: 입과자 확정 후 2일 전 안내 공문과 개별 문자 발송",
                    "④ 교육 수강: 울산훈련원 정문 면회실 시작 20분 전 집합"
                  ]
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "1차"
                    },
                    {
                      text: "2차"
                    }
                  ]
                }
              ]
            },
            {
              head: {
                icon: "<svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2\"/><circle cx=\"8.5\" cy=\"7\" r=\"4\"/><line x1=\"20\" y1=\"8\" x2=\"20\" y2=\"14\"/><line x1=\"23\" y1=\"11\" x2=\"17\" y2=\"11\"/></svg>",
                title: "인력채용 지원",
                sub: "협력사 구인난 해소 지원",
                key: { v: "채용 지원 채널 2개", l: "인적자원개발컨소시엄 · 삼성그룹 전자계열 채용한마당" }
              },
              parts: [
                {
                  t: "desc",
                  html: "구인난을 겪고 있는 협력사에 삼성SDI 채용교육 시스템(인적자원개발컨소시엄)을 통해 양질의 인력채용을 지원함으로써 협력사의 구인난 해소를 위한 채용지원 프로그램"
                },
                {
                  t: "box",
                  title: "지원 채널 ① — 인적자원개발컨소시엄",
                  html: "<div class=\"flow\" style=\"margin-bottom:.5rem\"> <span class=\"fs\">인력모집<br>(삼성SDI)</span><span class=\"fa\">➜</span> <span class=\"fs\">면접/채용<br>예정자 선별</span><span class=\"fa\">➜</span> <span class=\"fs\">입문교육<br>(1개월)<br>기본소양·직무</span><span class=\"fa\">➜</span> <span class=\"fs\" style=\"background:var(--navy);color:#fff;border-color:transparent\">채용여부<br>확정</span> </div>"
                },
                {
                  t: "box",
                  style: "margin-top:.1rem",
                  title: "지원 채널 ② — 삼성그룹 전자계열 채용한마당",
                  html: "<div class=\"flow\" style=\"margin-bottom:.5rem\"> <span class=\"fs\">삼성전자계열<br>협력사 참여</span><span class=\"fa\">➜</span> <span class=\"fs\">인력모집</span><span class=\"fa\">➜</span> <span class=\"fs\">현장채용 및<br>심층면접 진행</span><span class=\"fa\">➜</span> <span class=\"fs\" style=\"background:var(--navy);color:#fff;border-color:transparent\">채용<br>여부확정</span> </div>"
                },
                {
                  t: "raw",
                  html: "<div style=\"margin-top:1rem;\"> <img loading=\"lazy\" decoding=\"async\" src=\"images/hiring-fair.jpg\" width=\"790\" height=\"658\" alt=\"삼성그룹 전자계열 채용한마당 현장\" style=\"width:100%;height:200px;object-fit:cover;border-radius:10px;\"> </div>"
                },
                {
                  t: "raw",
                  html: "<p style=\"font-size:.78rem;color:var(--g500);margin-top:.4rem;text-align:center\">삼성그룹 전자계열 채용한마당 현장</p>"
                },
                {
                  t: "tags",
                  tags: [
                    {
                      text: "삼성SDI와 거래하는 전체 협력사",
                      cls: "a"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

/* 혁신활동 소개 자료(PDF를 쪽별 이미지로 변환): 브라우저의 PDF 뷰어 설정과 무관하게 모든 브라우저에서 보이도록 이미지로 넘겨 본다 */
window.pdfNav = function (el, d) {
  var box = el.closest('.pdf-embed'); if (!box) return;
  var n = +box.getAttribute('data-n'), p = +box.getAttribute('data-p') + d;
  if (p < 1) p = 1; if (p > n) p = n;
  box.setAttribute('data-p', p);
  var img = box.querySelector('img');
  img.src = box.getAttribute('data-dir') + '/p' + (p < 10 ? '0' : '') + p + '.jpg';
  img.alt = '혁신활동 소개 자료 ' + p + '쪽';
  box.querySelector('.pv-c').textContent = p === 1 ? '표지' : p === n ? '끝' : (p - 1) + ' / ' + (n - 2);   // 자료 속 쪽 번호(1~14)에 맞춤: 1쪽=표지, 16쪽=마무리
  var b = box.querySelectorAll('.pv-b'); b[0].disabled = p <= 1; b[1].disabled = p >= n;
  if (el.blur) el.blur();   // 단추에 포커스가 남아 Enter·Space가 슬라이드 이동과 겹치지 않게
};
window.pdfZoom = function (el) {
  var box = el.closest('.pdf-embed'); if (!box) return;
  var o = document.createElement('div'); o.className = 'pv-zoom';
  var im = document.createElement('img'); im.src = el.src; o.appendChild(im);
  function close() { document.removeEventListener('keydown', key, true); o.remove(); }
  function key(e) {
    if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); return; }
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) { e.stopPropagation(); e.preventDefault(); window.pdfNav(box.querySelector('.pv-b'), d); im.src = box.querySelector('img').src; }
  }
  document.addEventListener('keydown', key, true);
  o.onclick = close; document.body.appendChild(o);
};