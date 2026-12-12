/* ==========================================================================
   YAMI Influencer Campaign Guideline — Single Source of Bilingual Content
   All user-facing copy lives here as { ko: "...", en: "..." } pairs.
   Supports simple inline formatting parsed by render.js:
     **bold**, *italic*, and [PLACEHOLDER] tokens.
   ========================================================================== */

window.GUIDE_CONTENT = {
  meta: {
    siteName: {
      ko: "YAMI 인플루언서 촬영 가이드",
      en: "YAMI Influencer Filming Guide"
    },
    campaignBadge: {
      ko: "2027.01 캠페인 가이드",
      en: "2027.01 Campaign Guide"
    },
    landingTitle: {
      ko: "YAMI 크리에이터 촬영 가이드",
      en: "YAMI Creator Filming Guide"
    },
    landingSubtitle: {
      ko: "촬영 전에 배정받은 카테고리를 선택해 필수 가이드와 레퍼런스 영상을 확인해 주세요.",
      en: "Select your assigned category before filming to review the required guidelines and reference videos."
    },
    landingCategoriesHeading: {
      ko: "카테고리 선택",
      en: "Select a category"
    },
    landingCampaignHeading: {
      ko: "프로모션 캠페인",
      en: "Promotional Campaigns"
    },
    landingTip: {
      ko: "모든 카테고리 페이지는 **Part 1 (카테고리 가이드)**과 **Part 2 (공통 가이드)**로 구성되어 있습니다.",
      en: "Every category page includes **Part 1 (Category guide)** and **Part 2 (Common guide)**."
    },
    footer: {
      ko: "문의: jenny.seo@yamibuy.com",
      en: "Contact: jenny.seo@yamibuy.com"
    }
  },

  ui: {
    backToHome: {
      ko: "전체 카테고리",
      en: "All categories"
    },
    part1Tab: {
      ko: "Part 1 · 카테고리",
      en: "Part 1 · Category"
    },
    part1CampaignTab: {
      ko: "Part 1 · 캠페인",
      en: "Part 1 · Campaign"
    },
    campaignCardBadge: {
      ko: "캠페인",
      en: "Campaign"
    },
    checklistCampaignGroup: {
      ko: "Part 1 · 프로모션 캠페인 핵심 포인트",
      en: "Part 1 · Promotional campaign key points"
    },
    part2Tab: {
      ko: "Part 2 · 공통 가이드",
      en: "Part 2 · Common guide"
    },
    part1Label: {
      ko: "PART 1",
      en: "PART 1"
    },
    part1TitlePrefix: {
      ko: "카테고리 가이드",
      en: "Category guide"
    },
    part2Label: {
      ko: "PART 2",
      en: "PART 2"
    },
    part2Title: {
      ko: "공통 가이드",
      en: "Common guide"
    },
    jumpMenuButton: {
      ko: "섹션 이동",
      en: "Jump to"
    },
    jumpMenuTitle: {
      ko: "바로 이동하기",
      en: "Jump to section"
    },
    referenceVideo: {
      ko: "레퍼런스 영상",
      en: "Reference video"
    },
    videoClipLabel: {
      ko: "레퍼런스",
      en: "Reference"
    },
    keyPoint: {
      ko: "핵심 포인트",
      en: "Key point"
    },
    comingSoonBadge: {
      ko: "준비 중",
      en: "Coming soon"
    },
    availableBadge: {
      ko: "가이드 보기",
      en: "View guide"
    },
    comingSoonCardTitle: {
      ko: "카테고리 가이드 준비 중입니다",
      en: "Category guide coming soon"
    },
    comingSoonCardBody: {
      ko: "이 카테고리의 세부 가이드는 곧 업데이트될 예정입니다. 아래 **Part 2 공통 가이드**는 모든 카테고리에 동일하게 적용되니 먼저 확인해 주세요.",
      en: "Detailed guidelines for this category are coming soon. Please review the **Part 2 Common guide** below first—it applies to every category."
    },
    goToPart2Cta: {
      ko: "Part 2 공통 가이드 보기",
      en: "Go to Part 2 Common guide"
    },
    checklistTitle: {
      ko: "업로드 전 체크리스트",
      en: "Pre-upload checklist"
    },
    checklistSubtitle: {
      ko: "촬영과 편집을 마친 뒤 업로드 전에 빠진 항목이 없는지 체크해 주세요.",
      en: "Before uploading, check off every item to make sure nothing is missing."
    },
    checklistPart1Group: {
      ko: "Part 1 · 카테고리 핵심 포인트",
      en: "Part 1 · Category key points"
    },
    checklistPart2Group: {
      ko: "Part 2 · 공통 가이드 핵심 포인트",
      en: "Part 2 · Common guide key points"
    },
    checklistProgressSuffix: {
      ko: "완료",
      en: "checked"
    },
    checklistReset: {
      ko: "초기화",
      en: "Reset"
    },
    badgeRequired: {
      ko: "[필수]",
      en: "[Required]"
    },
    badgeOptional: {
      ko: "[선택]",
      en: "[Optional]"
    },
    badgePromo: {
      ko: "[프로모션]",
      en: "[Promo]"
    },
    langToggleAria: {
      ko: "언어 전환 (한국어 / 영어)",
      en: "Switch language (Korean / English)"
    },
    timelineLabel: {
      ko: "권장 영상 구성",
      en: "Recommended video flow"
    },
    videoUnsupported: {
      ko: "이 브라우저에서는 동영상을 재생할 수 없습니다.",
      en: "Your browser does not support video playback."
    }
  },

  /* ========================================================================
     CATEGORIES (4 pages)
     ======================================================================== */
  categories: [
    {
      id: "home-kitchen",
      href: "home-kitchen.html",
      status: "ready",
      title: {
        ko: "홈 & 주방가전",
        en: "Home & Kitchen Appliances"
      },
      summary: {
        ko: "헤트라스 · 주방가전 · 밀폐진공용기 & 식기",
        en: "Hetras · Kitchen appliances · Vacuum-seal airtight containers & dishware"
      },
      intro: {
        ko: "홈 & 주방가전 카테고리는 3개의 세부 카테고리로 나뉩니다. 배정받은 제품에 해당하는 가이드를 확인해 주세요.",
        en: "The Home & Kitchen Appliances category is divided into 3 subcategories. Please check the guide that matches your assigned product."
      },
      sections: [
        {
          id: "hk-hetras",
          number: "1-1",
          title: {
            ko: "1-1. 헤트라스 (Hetras)",
            en: "1-1. Hetras"
          },
          videos: [
            {
              src: "assets/videos/home-kitchen/hetras-multi-space.mp4"
            }
          ],
          bullets: [
            {
              ko: "구매한 패키지를 **언박싱해서 예쁘게 보여준 뒤**, 각 제품을 **실제 사용하는 공간**(차 안, 욕실, 거실, 침실 등)에 하나씩 배치해 주세요.",
              en: "After **unboxing and neatly showcasing the package you bought**, place each product one by one in the **actual space where it's used** (car, bathroom, living room, bedroom, etc.)."
            },
            {
              ko: "향은 영상으로 전달되지 않아요. 그래서 '향'을 말로 설명하기보다 **프리미엄 패키지 자체가 공간을 꾸며주는 인테리어 소품**이 된다는 점을 보여주세요.",
              en: "Scents can't come through on video. Instead of just describing the fragrance in words, show how the **premium packaging itself doubles as a stylish decor piece** that elevates the space."
            },
            {
              ko: "예시: 헤트라스 스프레이를 구매했다면 **커튼에 직접 뿌리는 장면**을 보여주세요. 사용하는 동작, 공간, 패키지 디자인이 한 화면에 함께 담기도록 촬영해 주세요.",
              en: "Example: If you bought a Hetras spray, film yourself **spraying it directly onto your curtains**. Frame the shot so the action, the space, and the packaging design all appear together."
            }
          ],
          keyPoint: {
            ko: "용도에 맞는 공간 × 패키지 디자인. 향은 '보이는 장면'으로 전달합니다.",
            en: "The right space for each use × packaging design. Convey the scent through what viewers can see."
          }
        },
        {
          id: "hk-appliances",
          number: "1-2",
          title: {
            ko: "1-2. 주방가전 (예: 닥터하우스 멀티쿠커)",
            en: "1-2. Kitchen Appliances (e.g., Dr. House Multi-Cooker)"
          },
          videoNote: {
            ko: "3개 레퍼런스",
            en: "3 references"
          },
          videos: [
            {
              src: "assets/videos/home-kitchen/appliance-ref.mp4",
              label: { ko: "레퍼런스 1", en: "Reference 1" }
            },
            {
              src: "assets/videos/home-kitchen/appliance-ref-2.mp4",
              label: { ko: "레퍼런스 2", en: "Reference 2" }
            },
            {
              src: "assets/videos/home-kitchen/appliance-ref-3.mp4",
              label: { ko: "레퍼런스 3", en: "Reference 3" }
            }
          ],
          bullets: [
            {
              ko: "제품의 **다양한 기능**을 보여주어 시청자가 *\"이거 하나 있으면 생활이 훨씬 편해지겠다\"*고 느끼게 해주세요.",
              en: "Highlight the product's **versatile features** so viewers think, *\"Having this one appliance would make my life so much easier.\"*"
            },
            {
              ko: "**요리는 기능을 보여주기 위한 수단**이에요. 요리 과정만 길게 보여주지 말고, 요리를 하면서 핵심 기능이 화면에 드러나게 해주세요.",
              en: "**Cooking is just the vehicle to showcase the features.** Don't linger on long recipe steps—make sure the key features stand out on screen as you cook."
            },
            {
              ko: "**닥터하우스 멀티쿠커:** 팬 2종을 **모두** 등장시키고, 각 팬으로 요리하며 각각의 특징과 강점을 보여주세요.",
              en: "**Dr. House Multi-Cooker:** Feature **both** pans, cooking with each one to show its unique strengths and best uses."
            },
            {
              ko: "꼭 보여줘야 할 기능과 촬영 예시:",
              en: "Must-show features and filming examples:"
            }
          ],
          table: {
            headers: [
              { ko: "기능", en: "Feature" },
              { ko: "이렇게 보여주세요 (예시)", en: "How to show it (examples)" }
            ],
            rows: [
              [
                { ko: "온도 조절", en: "Temperature control" },
                {
                  ko: "다이얼/버튼 클로즈업, 요리 단계에 맞춰 온도를 바꾸는 장면",
                  en: "Close-up of the dial/buttons, adjusting the heat to match each cooking step"
                }
              ],
              [
                { ko: "열 보존 기능", en: "Heat retention" },
                {
                  ko: "전원을 끈 뒤에도 따뜻하게 유지되는 모습 (김, 보글보글 끓는 장면)",
                  en: "Food staying hot even after turning off the power (steam rising, simmering)"
                }
              ],
              [
                { ko: "분리형 케이블", en: "Detachable power cord" },
                {
                  ko: "케이블을 분리해 식탁으로 바로 옮겨 서빙하는 장면",
                  en: "Unplugging the cord and carrying the cooker straight to the dining table to serve"
                }
              ],
              [
                { ko: "팬 2종", en: "2 types of pans" },
                {
                  ko: "팬별로 어울리는 요리를 하나씩 만들며 차이점 보여주기",
                  en: "Making one dish suited to each pan to show how they differ"
                }
              ]
            ]
          },
          keyPoint: {
            ko: "요리 영상이 아니라 '기능 시연' 영상입니다.",
            en: "This isn't a cooking video—it's a feature demo video."
          }
        },
        {
          id: "hk-containers",
          number: "1-3",
          title: {
            ko: "1-3. 밀폐진공용기 & 식기",
            en: "1-3. Vacuum-Seal Airtight Containers & Dishware"
          },
          videos: [
            {
              src: "assets/videos/home-kitchen/container-dishware-ref.mp4"
            }
          ],
          featureBlock: {
            heading: {
              ko: "네오플램(Neoflam) 전용 밀폐용기: 제품 특징",
              en: "Neoflam Dedicated Airtight Containers: Product Features"
            },
            bullets: [
              {
                ko: "전용 펌프를 활용한 진공 밀봉 기술로 용기 내부의 공기를 효과적으로 제거하여 식재료의 신선함을 오래 유지합니다.",
                en: "Vacuum-seal technology using a dedicated vacuum pump effectively removes air inside the container to keep ingredients fresh longer."
              },
              {
                ko: "고품질 내열 유리 소재로 제작되어 전자레인지에 직접 데울 수 있어 일상적인 조리 및 가온 니즈를 충족합니다.",
                en: "Made with high-quality heat-resistant glass, it can go straight into the microwave for everyday cooking and reheating needs."
              },
              {
                ko: "밀봉 링과 튼튼한 잠금 장치 설계로 뒤집어도 국물이 새지 않아 안심하고 휴대할 수 있습니다.",
                en: "Designed with a sealing ring and sturdy locking clips so liquids won't leak even when flipped upside down, making it safe to carry anywhere."
              },
              {
                ko: "매끄러운 유리 표면은 기름때가 잘 끼지 않아 세척이 간편하고 냄새 배임이 적습니다.",
                en: "The smooth glass surface resists grease buildup, making it easy to clean and less prone to lingering odors."
              },
              {
                ko: "심플하고 깔끔한 투명 디자인으로 냉장고 내부를 한눈에 알아보기 쉽게 정돈할 수 있습니다.",
                en: "The simple, clean transparent design keeps your fridge neatly organized so you can see everything at a glance."
              }
            ],
            note: {
              ko: "**레퍼런스 영상을 참고해, 위 특징을 말로만 설명하지 말고 모두 화면으로 보여주세요.** 촬영 방법은 아래 표를 참고해 주세요.",
              en: "**Check the reference video and visually show every feature above on screen instead of only talking about them.** Refer to the table below for how to film each one."
            }
          },
          bullets: [
            {
              ko: "단순히 음식을 담는 장면이 아니라, **일반 용기·식기와 비교했을 때 어떤 불편함을 해결해 주는지** 보여주세요.",
              en: "Don't just show food going into a container—show **what everyday frustrations it solves compared to regular containers and dishware**."
            },
            {
              ko: "**말로만 설명하지 말고, 눈에 보이게 시연해 주세요.** 레퍼런스 영상을 참고해 각 기능이 실제로 눈에 띄도록 촬영해 주세요.",
              en: "**Don't just explain it—demonstrate it visually.** Check the reference video and film each feature so it clearly stands out on screen."
            }
          ],
          table: {
            headers: [
              { ko: "기능", en: "Feature" },
              { ko: "이렇게 보여주세요", en: "How to show it" }
            ],
            rows: [
              [
                { ko: "밀봉·진공 기술", en: "Vacuum-seal technology" },
                {
                  ko: "**김 봉지를 넣고 전용 펌프로 공기를 빼면** 봉지가 쪼그라드는 장면 → 공기를 완벽하게 빼서 신선 식품을 더 오래 보관",
                  en: "**Place a seaweed snack pack inside and pump out the air with the dedicated vacuum pump** so the pack shrinks → removes air completely to keep fresh food fresher longer"
                }
              ],
              [
                { ko: "신선함 유지", en: "Freshness retention" },
                {
                  ko: "(가능하면) 같은 재료를 **이 용기 vs 일반 용기**에 넣고 며칠 뒤 상태를 비교하는 Before & After",
                  en: "(If possible) A before-and-after comparing the same ingredient stored in **this container vs. a regular container** after a few days"
                }
              ],
              [
                { ko: "밀폐력", en: "Leakproof seal" },
                {
                  ko: "**물을 넣고 흔들어도** 새지 않는 장면",
                  en: "**Filling it with water and shaking it** to show zero leaks"
                }
              ],
              [
                { ko: "전면 유리 (뚜껑 포함)", en: "Full glass body (including lid)" },
                {
                  ko: "밖에서도 내용물이 잘 보이는 장면",
                  en: "A clear view of what's inside from the outside"
                }
              ],
              [
                { ko: "전자레인지 사용 가능", en: "Microwave safe" },
                {
                  ko: "용기째 그대로 전자레인지에 돌리는 장면",
                  en: "Putting the container straight into the microwave"
                }
              ],
              [
                { ko: "식기세척기 사용 가능", en: "Dishwasher safe" },
                {
                  ko: "용기와 식기를 식기세척기에 넣는 장면",
                  en: "Loading the containers and dishware into the dishwasher"
                }
              ],
              [
                { ko: "다양한 사이즈", en: "Multiple sizes" },
                {
                  ko: "사이즈별로 나란히 놓거나 겹쳐 쌓은 장면",
                  en: "Lining up the different sizes side by side or stacking them neatly"
                }
              ],
              [
                { ko: "심플한 구조 = 쉬운 세척", en: "Simple design = easy to wash" },
                {
                  ko: "분리하고 세척하는 간단한 과정",
                  en: "A quick clip of taking the parts apart and washing them effortlessly"
                }
              ]
            ]
          },
          keyPoint: {
            ko: "\"기능 → 시연 → 일반 제품과의 차이\"를 한 번에 보여주세요.",
            en: "Show \"feature → live demo → how it beats regular products\" all at once."
          }
        }
      ],
      checklist: [
        {
          id: "hk-chk-1",
          text: {
            ko: "[헤트라스] 언박싱 후 실제 사용 공간에 배치하고, 패키지 디자인이 인테리어 소품처럼 보이게 촬영했나요?",
            en: "[Hetras] After unboxing, did you place each item in its real-life space so the packaging shines as decor?"
          }
        },
        {
          id: "hk-chk-2",
          text: {
            ko: "[주방가전] 단순 요리 영상이 아니라 핵심 기능(온도 조절, 열 보존, 분리형 케이블, 팬 2종 등)이 눈에 띄게 시연되었나요?",
            en: "[Kitchen Appliances] Are the core features (temperature control, heat retention, detachable cord, both pans, etc.) clearly demonstrated rather than just cooking steps?"
          }
        },
        {
          id: "hk-chk-3",
          text: {
            ko: "[밀폐진공용기 & 식기] 말로만 설명하지 않고 기능 → 시연 → 일반 제품과의 차이를 눈에 보이게 보여줬나요?",
            en: "[Vacuum-Seal Airtight Containers & Dishware] Did you visually show \"feature → live demo → how it beats regular products\" instead of only talking about it?"
          }
        },
        {
          id: "hk-chk-4",
          text: {
            ko: "네오플램 제품 특징 5가지를 모두 화면으로 보여줬나요?",
            en: "Did you show all 5 Neoflam product features visually on screen?"
          }
        }
      ]
    },
    {
      id: "mom-baby",
      href: "mom-baby.html",
      status: "ready",
      title: {
        ko: "맘 & 베이비",
        en: "Mom & Baby"
      },
      summary: {
        ko: "전체 제품 프리뷰 · 아기와 실제 사용 · 강조 포인트",
        en: "Full product preview · Real-life use with your baby · Key highlights"
      },
      intro: {
        ko: "맘 & 베이비 영상이 좋은 성과를 내는 데에는 공통된 이유가 있어요. 성과가 좋았던 영상들은 **구매한 제품을 처음에 한 번에 보여주고**, 이어서 **내 아기와 함께 실제로 사용하는 모습**을 보여줍니다. 시청자가 *\"우리 아이에게도 똑같은 제품을 사주고 싶다\"*고 느끼게 만드는 것이 목표예요.",
        en: "Top-performing Mom & Baby videos share a clear formula. The best videos **show all the purchased products together right at the start**, then follow up with **real-life scenes using them with your own baby**. The goal is to make viewers think, *\"I want to buy this exact same product for my child too.\"*"
      },
      videoNote: {
        ko: "여러 레퍼런스 중 아기와 함께 제품을 실제로 사용하는 장면만 모아 편집",
        en: "Edited compilation of real-life product-use scenes with babies from multiple references"
      },
      videos: [
        {
          src: "assets/videos/mom-baby/momandbaby-ref.mp4"
        }
      ],
      sections: [
        {
          id: "mb-opening",
          title: {
            ko: "1. 오프닝: 구매한 제품 전체 프리뷰 = 훅",
            en: "1. Opening: Full Product Preview = Hook"
          },
          bullets: [
            {
              ko: "영상 초반에 이번 영상에서 소개할 **제품을 한 번에 모두 보여주세요.** 어떤 제품이 나올지 미리 보여주는 것 자체가 훅이 됩니다.",
              en: "At the beginning of the video, **show all the products you'll feature at once.** Previewing what's coming up acts as the hook itself."
            },
            {
              ko: "이 프리뷰는 **YAMI 박스 언박싱과 함께** 보여주세요. (공통 가이드 ① 언박싱: 영상 시작 10초 이내)",
              en: "Show this preview **alongside your YAMI box unboxing**. (Common guide ① Unboxing: within the first 10 seconds)"
            }
          ]
        },
        {
          id: "mb-real-use",
          title: {
            ko: "2. 내 아기와 함께 실제로 사용하기",
            en: "2. Real-Life Use With Your Baby"
          },
          bullets: [
            {
              ko: "제품을 나열하는 데서 끝내지 말고, **아기와 함께 직접 사용하는 장면**을 보여주세요. (이유식 먹이기, 간식 주기, 목욕·스킨케어 등)",
              en: "Don't stop at lining up the products—show **scenes actually using them with your baby** (feeding baby food, giving snacks, bath time, skincare, etc.)."
            },
            {
              ko: "아기의 반응과 엄마·아빠가 느끼는 편리함이 자연스럽게 담기도록 촬영해 주세요.",
              en: "Film naturally so both your baby's reactions and how convenient the product is for parents come through."
            },
            {
              ko: "제품의 권장 월령과 사용법에 맞게 사용해 주세요.",
              en: "Please use each product according to its recommended age range (months) and instructions."
            }
          ]
        },
        {
          id: "mb-highlights",
          title: {
            ko: "3. 이렇게 강조해 주세요",
            en: "3. Key Points to Highlight"
          },
          table: {
            headers: [
              { ko: "강조 포인트", en: "What to highlight" },
              { ko: "이렇게 보여주세요 (예시)", en: "How to show it (examples)" }
            ],
            rows: [
              [
                {
                  ko: "미국에서 믿을 수 있는 한국 육아용품 구하기가 어렵다",
                  en: "Hard to find trustworthy Korean baby products in the U.S."
                },
                {
                  ko: "\"미국에서는 믿고 먹일 한국 이유식/육아템 찾기가 정말 어려운데, YAMI에는 다 있어요\"처럼 실제 경험을 이야기하기",
                  en: "Share your real experience—e.g., \"It's so hard to find Korean baby food and baby essentials you can trust in the U.S., and YAMI has everything.\""
                }
              ],
              [
                {
                  ko: "깨끗한 성분",
                  en: "Clean ingredients"
                },
                {
                  ko: "이유식·간식의 **성분표를 클로즈업**하고, 어떤 점이 안심되는지 설명하기",
                  en: "Get a **close-up of the ingredient label** on the baby food or snacks and explain what gives you peace of mind"
                }
              ],
              [
                {
                  ko: "실제로 얻는 베네핏",
                  en: "Real-life benefits"
                },
                {
                  ko: "아기가 잘 먹는 모습, 육아가 편해지는 순간 등 아기와 함께하는 장면 속에서 보여주기",
                  en: "Show it right inside moments with your baby—like your baby happily eating or moments when parenting gets easier"
                }
              ],
              [
                {
                  ko: "왜 YAMI인가",
                  en: "Why YAMI"
                },
                {
                  ko: "미국에서 구하기 어려운 한국·일본 육아용품의 다양한 셀렉션 + 경쟁력 있는 가격 (공통 가이드 ③)",
                  en: "Wide product selection of hard-to-find Korean & Japanese baby products in the U.S. + competitive pricing (Common guide ③)"
                }
              ]
            ]
          }
        }
      ],
      keyPoint: {
        ko: "전체 제품 프리뷰(훅) → 내 아기와 실제 사용 → \"우리 아이에게도 사주고 싶다\". 제품의 장점과 함께 'YAMI에서 사야 하는 이유'를 꼭 연결해 주세요.",
        en: "Full product preview (hook) → real-life use with your baby → \"I want to buy this for my child too.\" Always connect the product's strengths to why shoppers should buy on YAMI."
      },
      checklist: [
        {
          id: "mb-chk-1",
          text: {
            ko: "영상 초반(10초 이내) YAMI 박스 언박싱과 함께 구매한 제품 전체 프리뷰를 훅으로 보여줬나요?",
            en: "Did you open with a full product preview as your hook alongside the YAMI box unboxing (within the first 10 seconds)?"
          }
        },
        {
          id: "mb-chk-2",
          text: {
            ko: "권장 월령과 사용법에 맞게 내 아기와 함께 실제로 사용하는 장면(반응·편리함)을 담았나요?",
            en: "Did you film real-life use with your baby (reactions and convenience) following the recommended age range (months) and instructions?"
          }
        },
        {
          id: "mb-chk-3",
          text: {
            ko: "이유식·간식의 성분표 클로즈업, 실제 베네핏, 그리고 YAMI에서 사야 하는 이유(한국·일본 육아용품 셀렉션 & 가격)를 함께 연결했나요?",
            en: "Did you include a close-up of the ingredient label, real-life benefits, and why to buy on YAMI (Korean & Japanese baby product selection and pricing)?"
          }
        }
      ]
    },
    {
      id: "beauty-personal-care",
      href: "beauty-personal-care.html",
      status: "ready",
      title: {
        ko: "뷰티 & 퍼스널케어",
        en: "Beauty & Personal Care"
      },
      summary: {
        ko: "뷰티 · 퍼스널케어: 헤어·두피 케어",
        en: "Beauty · Personal Care: Hair & Scalp Care"
      },
      sections: [
        {
          id: "bpc-beauty",
          title: {
            ko: "뷰티",
            en: "Beauty"
          },
          lead: {
            ko: "뷰티는 경쟁이 치열한 카테고리예요. 제품을 '소개'하는 것만으로는 부족해요. **직접 발라서 보여주는 눈에 보이는 차이**, 그리고 **왜 이 제품을 YAMI에서 사야 하는지**가 핵심입니다.",
            en: "Beauty is a fiercely competitive category. Simply introducing a product isn't enough—what matters most is **showing a visible difference by applying it yourself** and **explaining why shoppers should buy it on YAMI**."
          },
          bulletsHeading: {
            ko: "뷰티 촬영 기본 원칙",
            en: "Beauty Filming Ground Rules"
          },
          bullets: [
            {
              ko: "**한 영상에 너무 많은 제품을 담지 마세요.** 메인 제품 **2~3개**만 골라 그 제품에 집중해 주세요.",
              en: "**Don't pack too many products into one video.** Pick just **2–3 main products** and stay focused on them."
            },
            {
              ko: "제품을 **직접 얼굴에 바르는 장면**을 꼭 보여주세요.",
              en: "Always include clips of yourself **applying the products directly onto your face**."
            },
            {
              ko: "사용 후 피부가 어떻게 좋아졌는지 **사용 전·후(Before & After)**로 시각적으로 보여주세요.",
              en: "Visually show how your skin improved afterward with a clear **before & after**."
            },
            {
              ko: "제품마다 **베네핏, 즉 왜 이 제품을 선택했는지**를 함께 이야기해 주세요.",
              en: "For each product, share its **benefits—and why you chose it**."
            },
            {
              ko: "**메이크업 제품**이라면 직접 착용하고, 기존에 쓰던 제품이나 미국 제품과 비교해 **얼마나 편리한지, 시간이 지나도 얼마나 유지되는지** 보여주세요.",
              en: "For **makeup products**, wear them yourself and show **how much more convenient they are and how well their staying power holds up over time** compared to your usual products or U.S. alternatives."
            }
          ],
          refCards: {
            heading: {
              ko: "레퍼런스 영상별 참고 포인트",
              en: "Reference Videos & Key Takeaways"
            },
            items: [
              {
                id: "bpc-beauty-ref-1",
                title: {
                  ko: "레퍼런스 1: 선크림 (미국 vs 일본 선크림 비교)",
                  en: "Reference 1: Sunscreen (U.S. vs. Japanese Sunscreen Comparison)"
                },
                videoSrc: "assets/videos/beauty-personal-care/beauty-ref-1.mp4",
                bullets: [
                  {
                    ko: "미국 선크림과 일본 선크림을 비교하며, 일본 제품이 **발림성, 텍스처** 등에서 얼마나 좋은지 시각적으로 보여줘요.",
                    en: "Compares a U.S. sunscreen with a Japanese sunscreen, visually showing how much better the Japanese formula is in **how it spreads / application and texture**."
                  },
                  {
                    ko: "**굉장히 얇게 발리지만, 실제로 바른 부분은 검게 보호되고 있는 사진**(예: UV 카메라)을 보여줘요.",
                    en: "Shows **a shot proving that even though it applies super thin, the applied area is solidly protected in dark coverage** (e.g., a UV camera)."
                  },
                  {
                    ko: "**바르지 않은 얼굴 vs 바른 얼굴**을 비교해 제품이 실제로 효과가 있다는 것을 보여줘요.",
                    en: "Compares **bare skin vs. sunscreen-applied skin** to prove the product actually works."
                  }
                ]
              },
              {
                id: "bpc-beauty-ref-2",
                title: {
                  ko: "레퍼런스 2: 민감성 피부 (동아제약)",
                  en: "Reference 2: Sensitive Skin (Dong-A Pharmaceutical)"
                },
                videoSrc: "assets/videos/beauty-personal-care/beauty-ref-2.mp4",
                bullets: [
                  {
                    ko: "여드름 등 **민감성 피부 고민이 있는 쇼퍼**를 타깃으로, 동아제약 제품 사용 후 **사용 전·후 변화**를 시각적으로 보여줘요.",
                    en: "Targets **shoppers with sensitive skin concerns** such as acne, visually showing the **before & after results** from using Dong-A Pharmaceutical products."
                  },
                  {
                    ko: "**한국 약국 화장품은 미국에서, 아마존에서도 구하기 어렵다**는 점을 강조해 **YAMI에서 사야 할 이유**를 만들어요.",
                    en: "Emphasizes that **Korean pharmacy skincare is hard to find in the U.S.—even on Amazon**, creating a compelling **reason to buy on YAMI**."
                  },
                  {
                    ko: "**YAMI는 정품만 취급하기 때문에 가품 걱정이 없다**는 점도 강조해요.",
                    en: "Also highlights that **YAMI only carries authentic products, so there's zero worry about counterfeit products**."
                  }
                ]
              },
              {
                id: "bpc-beauty-ref-3",
                title: {
                  ko: "레퍼런스 3: 메인 제품 2개에 집중",
                  en: "Reference 3: Focusing on Just 2 Main Products"
                },
                videoSrc: "assets/videos/beauty-personal-care/beauty-ref-3.mp4",
                bullets: [
                  {
                    ko: "제품을 **2개만** 골라 집중해요.",
                    en: "Narrows the spotlight to **just 2 products**."
                  },
                  {
                    ko: "제품을 **직접 얼굴에 바르고**, 사용 후 피부가 어떻게 좋아졌는지 **사용 전·후**로 보여주며, 제품별 베네핏(왜 이 제품을 선택했는지)을 함께 전달해요.",
                    en: "Shows **applying each product directly to the face**, proves how the skin improved with a **before & after**, and shares each product's benefits (why they chose it)."
                  }
                ]
              },
              {
                id: "bpc-beauty-ref-4",
                title: {
                  ko: "레퍼런스 4: 메이크업",
                  en: "Reference 4: Makeup"
                },
                videoSrc: "assets/videos/beauty-personal-care/beauty-ref-4.mp4",
                bullets: [
                  {
                    ko: "메이크업 제품을 **직접 착용**하고, 기존에 쓰던 제품이나 미국 제품과 비교해 **얼마나 편리한지** 전달해요.",
                    en: "Shows **wearing the makeup product directly** and highlights **how much more convenient it is** compared to their usual go-to or U.S. products."
                  },
                  {
                    ko: "**편리한 디자인**을 강조하고, **8시간 후에도 처음 그대로 유지된 모습**을 보여줘요.",
                    en: "Highlights the **convenient design** and shows **staying power that still looks freshly applied 8 hours later**."
                  },
                  {
                    ko: "제품의 **핵심 베네핏**과 함께 '이 정도로 다르다'는 점을 보여줘서, 시청자가 **쓰던 제품에서 갈아타고 싶게** 만들어요.",
                    en: "Pairs the product's **core benefits** with a clear \"here's how different it is\" moment so viewers **want to switch from what they currently use**."
                  }
                ]
              }
            ]
          },
          keyPoint: {
            ko: "메인 제품 2~3개 → 직접 발라서 Before & After → 제품별 선택 이유 → 'YAMI에서 사야 하는 이유'(구하기 어려운 제품, 정품 보장, 가격).",
            en: "2–3 main products → apply directly for before & after → why you chose each product → \"why buy on YAMI\" (hard-to-find products, authentic products guaranteed, great pricing)."
          }
        },
        {
          id: "bpc-scalp-care",
          title: {
            ko: "퍼스널케어: 헤어·두피 케어 (예: EPAIS)",
            en: "Personal Care: Hair & Scalp Care (e.g., EPAIS)"
          },
          videoLayout: "stack",
          videos: [
            {
              src: "assets/videos/beauty-personal-care/scalp-care-ref-1.mp4",
              label: { ko: "레퍼런스 영상 1", en: "Reference video 1" }
            },
            {
              src: "assets/videos/beauty-personal-care/scalp-care-ref-2.mp4",
              label: { ko: "레퍼런스 영상 2", en: "Reference video 2" }
            }
          ],
          videoAlert: {
            ko: "⚠️ **두 레퍼런스 영상 모두 이 구성을 잘 표현하고 있어요. 촬영 전 반드시 두 영상을 처음부터 끝까지 전체 다 참고해 주세요!**",
            en: "⚠️ **Both reference videos demonstrate this flow really well. Before filming, be sure to watch both videos all the way through from start to finish!**"
          },
          flowTable: {
            heading: {
              ko: "영상 구성 흐름",
              en: "Video Flow"
            },
            headers: [
              { ko: "순서", en: "Step" },
              { ko: "이렇게 보여주세요", en: "How to show it" }
            ],
            rows: [
              [
                { ko: "① 두피 고민", en: "① Scalp concerns" },
                {
                  ko: "나의 **두피 고민을 시각적으로** 보여주세요.",
                  en: "Show your **scalp concerns visually** on camera."
                }
              ],
              [
                { ko: "② Before & After", en: "② Before & After" },
                {
                  ko: "관리 방법을 공유하기 전에, **좋아진 두피 상태를 사용 전·후(Before & After)** 형식으로 먼저 보여주세요.",
                  en: "Before sharing your routine, show the **improved scalp condition first in a before & after** format."
                }
              ],
              [
                { ko: "③ 관리 방법 + 베네핏", en: "③ Routine + benefits" },
                {
                  ko: "실제 관리 방법을 공유하면서 제품의 베네핏을 강조해 주세요. (아래 핵심 장면 참고)",
                  en: "Highlight the product's benefits while sharing your actual routine. (See the key scenes below)"
                }
              ]
            ]
          },
          bulletsHeading: {
            ko: "꼭 담아야 할 핵심 장면 (EPAIS 예시)",
            en: "Must-Include Key Scenes (EPAIS Example)"
          },
          bullets: [
            {
              ko: "**앰플 제형:** 돌려서 오픈한 뒤 누르면 **앰플이 엄청나게 나오는 장면**을 시각적으로 강조해 주세요. 그런데도 **떡지지 않아요.**",
              en: "**Ampoule texture:** Twist open, press down, and visually highlight **how generously the ampoule dispenses**—yet it **won't leave hair greasy or flat.**"
            },
            {
              ko: "**두피 특화 엑소좀:** **모공보다 3008배 작은 두피 특화 엑소좀**이 들어있다는 점을 강조해 주세요.",
              en: "**Scalp-specific exosome:** Highlight that it contains **scalp-specific exosomes 3,008x smaller than pores**."
            },
            {
              ko: "**실제 사용 장면:** 실제로 **머리를 감고 바르는 장면**을 연출해 주세요.",
              en: "**Real-life use:** Film yourself actually **washing your hair and applying the product**."
            },
            {
              ko: "**뿌리볼륨:** **젖은 머리에 바른 뒤 말리면 뿌리볼륨이 산다**는 점을 보여주세요.",
              en: "**Root volume:** Show how **applying it to wet hair and drying it boosts your root volume**."
            },
            {
              ko: "**리프팅 효과는 덤:** **빗질을 하면서 두피 자극**까지 할 수 있어 리프팅 효과는 덤이에요.",
              en: "**Bonus lifting effect:** **Brushing while stimulating the scalp** gives you a lifting effect as a bonus."
            }
          ],
          warningBox: {
            lines: [
              {
                ko: "🚫 **절대로 제품만 보여주고 설명하지 말아주세요.**",
                en: "🚫 **Never just show the product and talk about it.**"
              },
              {
                ko: "실제로 사용하는 장면을 연출하고, **사용 전과 후의 차이를 시각적으로** 보여주세요. 그 과정 속에서 제품의 특장점을 자연스럽게 언급해 주시면 됩니다.",
                en: "Film yourself actually using it and **visually show the before & after difference**. Naturally mention the product's key benefits as you go through that process."
              }
            ]
          },
          keyPoint: {
            ko: "두피 고민 → Before & After → 실제 사용(감고 → 바르고 → 말리고 → 빗질)하며 특장점 전달.",
            en: "Scalp concerns → before & after → deliver key benefits while actually using it (wash → apply → dry → brush)."
          }
        }
      ],
      checklist: [
        {
          id: "bpc-chk-b1",
          text: {
            ko: "메인 제품을 2~3개로 좁혔나요?",
            en: "Did you narrow it down to 2–3 main products?"
          }
        },
        {
          id: "bpc-chk-b2",
          text: {
            ko: "직접 얼굴에 바르고 사용 전·후 차이를 화면으로 보여줬나요?",
            en: "Did you apply them on your face and show the before & after on screen?"
          }
        },
        {
          id: "bpc-chk-b3",
          text: {
            ko: "(메이크업) 직접 착용하고 시간이 지난 뒤의 지속력을 보여줬나요?",
            en: "(Makeup) Did you wear it and show how it holds up hours later?"
          }
        },
        {
          id: "bpc-chk-1",
          text: {
            ko: "사용 전·후(Before & After) 두피 변화를 화면으로 보여줬나요?",
            en: "Did you show the before & after scalp change on screen?"
          }
        },
        {
          id: "bpc-chk-2",
          text: {
            ko: "제품을 실제로 사용하는 장면(감고 → 바르고 → 말리고 → 빗질)을 담았나요?",
            en: "Did you film yourself actually using it (wash → apply → dry → brush)?"
          }
        }
      ]
    },
    {
      id: "branding",
      href: "branding.html",
      status: "coming-soon",
      title: {
        ko: "브랜딩",
        en: "Branding"
      },
      summary: {
        ko: "카테고리 가이드 준비 중입니다",
        en: "Category guide coming soon"
      },
      sections: [],
      checklist: []
    }
  ],

  /* ========================================================================
     PROMOTIONAL CAMPAIGNS (campaign.html — own page, Part 1 + shared Part 2)
     ======================================================================== */
  campaign: {
    id: "campaign",
    href: "campaign.html",
    isCampaign: true,
    status: "ready",
    title: {
      ko: "프로모션 캠페인",
      en: "Promotional Campaigns"
    },
    part1Heading: {
      ko: "프로모션 캠페인 (예: 설날, 블랙프라이데이)",
      en: "Promotional Campaigns (e.g., Lunar New Year (Seollal), Black Friday)"
    },
    summary: {
      ko: "설날, 블랙프라이데이 등 캠페인에 배정된 경우",
      en: "If you're assigned to a campaign like Lunar New Year or Black Friday"
    },
    intro: {
      ko: "설날, 블랙프라이데이처럼 특정 프로모션 캠페인에 배정되셨다면, 영상의 목표는 **\"지금 YAMI에서 사야 하는 이유\"**를 만들어 캠페인 페이지로 트래픽을 보내는 것이에요. 배정받은 캠페인의 기간과 혜택은 개별 브리프에서 꼭 확인해 주세요.",
      en: "If you're assigned to a specific promotional campaign like Lunar New Year (Seollal) or Black Friday, the goal of your video is to create a clear **\"why buy on YAMI right now\"** moment that drives traffic to the campaign page. Be sure to check your individual brief for your assigned campaign's dates and offers."
    },
    videoNote: {
      ko: "3개 레퍼런스를 편집 없이 합본",
      en: "3 full references compiled without cuts"
    },
    videos: [
      {
        src: "assets/videos/campaign/promo-campaign.mp4"
      }
    ],
    sections: [
      {
        id: "camp-dates",
        title: {
          ko: "1. 프로모션 기간을 정확하게",
          en: "1. State the Promotion Period Clearly"
        },
        bullets: [
          {
            ko: "프로모션의 **정확한 기간**(시작일~종료일)을 멘트와 자막으로 명확하게 알려주세요.",
            en: "Clearly state the **exact promotion period** (start date to end date) both verbally and in on-screen captions."
          },
          {
            ko: "\"지금 사야 하는 이유\"가 분명해지도록, 기간 한정이라는 점을 강조해 주세요.",
            en: "Emphasize that it's a limited-time offer so the \"reason to buy right now\" is unmistakable."
          }
        ]
      },
      {
        id: "camp-pricing",
        title: {
          ko: "2. 그 시점의 가격으로 쇼핑한 경험",
          en: "2. Your Shopping Experience at Promotional Prices"
        },
        bullets: [
          {
            ko: "프로모션 기간의 **경쟁력 있는 가격**으로 구매한 제품과 실제 쇼핑 경험을 보여주세요.",
            en: "Show the products you bought at **competitive prices** during the promotion period along with your real shopping experience."
          },
          {
            ko: "앱에서 할인된 가격이 보이는 화면을 함께 보여주면 더 효과적이에요. (공통 가이드 ④)",
            en: "It's even more effective if you include an app screen clip showing the discounted prices. (Common guide ④)"
          }
        ]
      },
      {
        id: "camp-connect",
        title: {
          ko: "3. 프로모션 + 제품 + YAMI의 강점 연결",
          en: "3. Connect the Promotion + Product + YAMI's Strengths"
        },
        bullets: [
          {
            ko: "프로모션 혜택, 소개하는 제품의 매력, YAMI의 강점(가격 경쟁력, 빠른 배송, 다양한 셀렉션)을 함께 엮어 주세요. (공통 가이드 ③)",
            en: "Tie together the promotional offer, what makes the product appealing, and YAMI's strengths (competitive pricing, fast shipping, and wide product selection). (Common guide ③)"
          }
        ]
      }
    ],
    keyPoint: {
      ko: "정확한 기간 → 그 시점의 가격으로 구매한 경험 → \"지금 YAMI에서 사야 하는 이유\".",
      en: "Exact promotion period → shopping experience at those prices → \"why buy on YAMI right now.\""
    },
    checklist: [
      {
        id: "camp-chk-1",
        text: {
          ko: "프로모션의 정확한 기간(시작일~종료일)과 기간 한정 혜택을 멘트와 자막으로 명확히 안내했나요?",
          en: "Did you clearly state the exact promotion period (start–end dates) and limited-time offer both verbally and in captions?"
        }
      },
      {
        id: "camp-chk-2",
        text: {
          ko: "프로모션 기간의 경쟁력 있는 가격(가능하면 앱 할인 가격 화면 포함)과 실제 쇼핑 경험을 보여줬나요?",
          en: "Did you show the competitive prices during the promotion period (ideally with an app screen clip of the discounted price) and your shopping experience?"
        }
      },
      {
        id: "camp-chk-3",
        text: {
          ko: "프로모션 혜택 + 제품 매력 + YAMI의 강점(가격, 배송, 셀렉션)을 연결해 \"지금 YAMI에서 사야 하는 이유\"를 만들었나요?",
          en: "Did you connect the promotion + product appeal + YAMI's strengths (pricing, shipping, product selection) to create a \"why buy on YAMI right now\" moment?"
        }
      }
    ]
  },

  /* ========================================================================
     PART 2 — COMMON GUIDE (Defined ONCE, rendered into every page: ①–⑤)
     ======================================================================== */
  common: {
    intro: {
      ko: "이 캠페인의 주인공은 **YAMI 플랫폼**입니다. 제품을 매력적으로 보여주면서도, 시청자가 *\"이 제품은 YAMI에서 사야겠다\"*고 느끼게 만드는 것이 목표예요. 아래 ①~④는 필수, ⑤는 선택입니다. **설날, 블랙프라이데이 등 프로모션 캠페인에 배정되셨다면 [프로모션 캠페인 가이드](campaign.html)도 꼭 확인해 주세요.**",
      en: "The star of this campaign is the **YAMI platform**. While showcasing the product attractively, the goal is to make viewers feel, *\"I need to buy this on YAMI.\"* Below, ①–④ are required and ⑤ is optional. **If you're assigned to a promotional campaign like Lunar New Year (Seollal) or Black Friday, be sure to check the [Promotional Campaigns Guide](campaign.html) as well.**"
    },
    groundRule: {
      title: {
        ko: "🗣️ 기본 원칙: 한국어 콘텐츠",
        en: "🗣️ Ground rule: Korean-language content"
      },
      bullets: [
        {
          ko: "모든 영상은 **한국어로 말하는 콘텐츠**여야 합니다. (멘트, 내레이션 모두 한국어)",
          en: "Every video must be **Korean**-speaking content. All talking and narration should be in **Korean**."
        },
        {
          ko: "영어를 추가하고 싶다면 **EN 자막(EN caption)**으로만 넣어주세요.",
          en: "If you want to include English, add it **only as English captions (EN captions)**."
        },
        {
          ko: "자막은 영어로 추가할 수 있지만, 영상 자체는 꼭 한국어로 진행해 주세요.",
          en: "English captions are welcome, but the video itself must be spoken in **Korean**."
        }
      ]
    },
    sections: [
      {
        id: "common-unboxing",
        badge: "required",
        title: {
          ko: "① YAMI 언박싱",
          en: "① YAMI Unboxing"
        },
        videoNote: {
          ko: "3개 레퍼런스의 언박싱 부분만 편집",
          en: "Edited unboxing segments from 3 references"
        },
        videos: [
          {
            src: "assets/videos/common/unboxing.mp4"
          }
        ],
        bullets: [
          {
            ko: "구매한 제품을 **YAMI 박스에서 꺼내며** 보여주세요.",
            en: "Show the products you bought **as you take them out of the YAMI box**."
          },
          {
            ko: "영상 구성: **아주 짧은 훅(Hook)으로 시작 → 영상 시작 10초 이내에 YAMI 언박싱**.",
            en: "Video structure: **Start with a super short hook → begin the YAMI unboxing within the first 10 seconds**."
          },
          {
            ko: "레퍼런스를 참고해 YAMI 박스를 시각적으로 더 매력적으로 보여주세요.",
            en: "Check the reference video for ways to make the YAMI box look visually appealing on camera."
          }
        ],
        timeline: [
          {
            step: "01",
            time: { ko: "0–3초", en: "0–3s" },
            label: { ko: "0–3초 훅", en: "0–3s Hook" }
          },
          {
            step: "02",
            time: { ko: "~10초", en: "~10s" },
            label: { ko: "~10초 YAMI 언박싱 시작", en: "~10s YAMI unboxing starts" }
          },
          {
            step: "03",
            time: { ko: "본론", en: "Main" },
            label: { ko: "제품 & 플랫폼 소개", en: "Product & platform intro" }
          },
          {
            step: "04",
            time: { ko: "엔딩", en: "Ending" },
            label: { ko: "엔딩: 쿠폰 코드", en: "Ending: Coupon code" }
          }
        ]
      },
      {
        id: "common-watch-to-end",
        badge: "required",
        title: {
          ko: "② 영상을 끝까지 보게 하는 장치",
          en: "② Keeping Viewers Watching to the End"
        },
        videoNote: {
          ko: "2개 레퍼런스",
          en: "2 references"
        },
        videos: [
          {
            src: "assets/videos/common/watch-to-end.mp4"
          }
        ],
        bullets: [
          {
            ko: "영상 초반에 **\"영상 끝까지 보면 $10 쿠폰 코드 있어요\"**를 멘트나 자막으로 알려주고, **마지막에 쿠폰 코드를 공개**해 주세요.",
            en: "Near the beginning of your video, say or show on screen **\"Watch till the end for a $10 coupon code!\"** and **reveal the coupon code at the end**."
          },
          {
            ko: "이유: **총 시청 시간**이 영상 성과에 직접 영향을 줍니다.",
            en: "Why: **Total watch time** directly impacts how well your video performs."
          }
        ]
      },
      {
        id: "common-why-yami",
        badge: "required",
        title: {
          ko: "③ 왜 YAMI에서 사야 하나요?",
          en: "③ Why Buy on YAMI?"
        },
        videoNote: {
          ko: "2개 레퍼런스",
          en: "2 references"
        },
        videos: [
          {
            src: "assets/videos/common/why-yami.mp4"
          }
        ],
        lead: {
          ko: "미국에는 쇼핑 플랫폼이 정말 많아요. 그중 **왜 YAMI에서 사야 하는지**를 영상 속에 자연스럽게 녹여주세요.",
          en: "There are so many shopping platforms in the U.S. Naturally weave into your video **why shoppers should choose YAMI**."
        },
        bullets: [
          {
            ko: "**가격 경쟁력:** 소개하는 제품이 Amazon 등 다른 플랫폼보다 저렴하다면 꼭 강조해 주세요. (촬영 시점에 실제 가격을 확인한 뒤 언급해 주세요.)",
            en: "**Competitive pricing:** If the featured product is cheaper than on Amazon or other platforms, be sure to highlight it. (Please verify the actual price at the time of filming before mentioning it.)"
          },
          {
            ko: "**빠른 배송:** 미국 전 지역 배송. 특히 **LA·NJ 인근 일부 지역은 오전 10:30 이전 주문 시 1일 배송(One-day delivery)**을 받을 수 있어요.",
            en: "**Fast shipping:** Nationwide U.S. delivery—and **select areas near LA and NJ get one-day delivery on orders placed before 10:30 AM**."
          },
          {
            ko: "**다양한 셀렉션:** 배정받은 카테고리에서 YAMI만의 폭넓은 상품 구성을 보여주세요. (예: 맘 & 베이비 카테고리에는 미국에서 구하기 어려운 **한국·일본 제품**이 경쟁력 있는 가격으로 많이 있어요.)",
            en: "**Wide product selection:** Showcase YAMI's broad assortment in your assigned category. (For example, the Mom & Baby category carries a huge range of hard-to-find **Korean and Japanese products** in the U.S. at competitive prices.)"
          }
        ],
        subblock: {
          heading: {
            ko: "제품 vs 플랫폼의 균형",
            en: "Balancing Product vs. Platform"
          },
          bullets: [
            {
              ko: "시청자가 제품을 사고 싶어지도록 **제품의 핵심 기능**은 꼭 보여주세요.",
              en: "Definitely showcase the **product's key features** so viewers want to buy it."
            },
            {
              ko: "하지만 **제품만 강조하지 마세요. 메인 하이라이트는 YAMI 플랫폼입니다.**",
              en: "However, **don't focus only on the product—the main highlight is the YAMI platform.**"
            },
            {
              ko: "예시: 레퍼런스 영상 속 크리에이터는 아기를 위한 **깨끗한 성분**이라는 제품 특징을 보여주는 데서 그치지 않고, **YAMI에서 쇼핑하는 것을 좋아하는 이유**(경쟁력 있는 가격, 미국에서 구하기 어려운 한국 육아용품의 다양한 셀렉션)도 함께 이야기해요.",
              en: "Example: The creator in the reference video doesn't stop at highlighting the product's **clean ingredients** for babies—they also share **why they love shopping on YAMI** (competitive prices and a wide product selection of Korean baby items that are hard to find in the U.S.)."
            }
          ]
        }
      },
      {
        id: "common-app-usage",
        badge: "required",
        title: {
          ko: "④ YAMI 앱 쇼핑 경험",
          en: "④ YAMI App Shopping Experience"
        },
        videoNote: {
          ko: "여러 레퍼런스 합본",
          en: "Compilation of multiple references"
        },
        videos: [
          {
            src: "assets/videos/common/app-usage.mp4"
          }
        ],
        bullets: [
          {
            ko: "웹보다 **앱의 UI/UX가 훨씬 편리**해서, 다양한 상품을 더 쉽게 둘러볼 수 있어요. 첫 구매를 **YAMI 앱**으로 하도록 자연스럽게 안내해 주세요.",
            en: "The **app's UI/UX is much smoother** than the website, making it far easier to browse all kinds of items. Naturally guide viewers to make their first purchase on the **YAMI app**."
          },
          {
            ko: "앱 화면은 **영상 초반(언박싱과 함께)** 또는 **영상 마지막**에 넣어주세요.",
            en: "Include the app screen clip **early in the video (alongside the unboxing)** or **at the end**."
          },
          {
            ko: "**검색 키워드를 화면에 보여주세요.** 소개한 제품을 찾을 때 실제로 사용한 검색어를 보여주거나, 추천하고 싶은 카테고리를 선택해 주요 제품을 보여주세요. (정확한 키워드를 알려주면 시청자가 제품을 훨씬 쉽게 찾을 수 있어요.)",
            en: "**Show the search keywords on screen.** Display the exact search term you used to find the featured product, or open a category you want to recommend and scroll through top picks. (Giving exact keywords makes it much easier for viewers to find the item.)"
          },
          {
            ko: "**$10 신규 쿠폰 등록 방법을 앱 화면으로 보여주세요.** 신규 고객은 쿠폰 입력 방법을 잘 몰라요. 레퍼런스처럼 쿠폰 코드를 입력하는 과정을 화면 녹화로 보여주시면 쿠폰 사용률이 크게 올라갑니다.",
            en: "**Show how to redeem the $10 new-user coupon in the app.** First-time shoppers often don't know where to enter a code. A quick screen recording of typing in the coupon code—just like in the reference—significantly boosts redemption."
          }
        ]
      },
      {
        id: "common-comment-event",
        badge: "optional",
        title: {
          ko: "⑤ 댓글 이벤트를 하시는 경우",
          en: "⑤ Running a Comment Event"
        },
        videos: [
          {
            src: "assets/videos/common/comment-event.mp4"
          }
        ],
        bullets: [
          {
            ko: "참여(Engagement)를 높이고 싶다면, **댓글을 남기면 구매 링크를 DM으로 보내주는** 방식(Comment-to-DM 자동화)을 활용해 보세요.",
            en: "If you want to boost engagement, try **Comment-to-DM automation**, where commenting triggers an automatic DM with the shopping link."
          },
          {
            ko: "**YAMI 제휴(Affiliate) 프로그램:** 본인 링크를 첨부하면 추가 수익을 받을 수 있어요. 예: **비식품 카테고리**에서 **신규 고객**이 구매하면 구매 건마다 **10% 추가 리워드**.",
            en: "**YAMI Affiliate Program:** Share your personal link to earn extra commission. For example, earn an **extra 10% reward** on every **non-food** purchase made by a **new customer**."
          },
          {
            ko: "제휴 프로그램 등록: [AFFILIATE_SIGNUP_LINK]",
            en: "Affiliate program sign-up: [AFFILIATE_SIGNUP_LINK]"
          }
        ]
      }
    ],
    checklist: [
      {
        id: "common-chk-0",
        text: {
          ko: "영상 속 멘트를 모두 한국어로 진행했나요? (영어는 EN 자막으로만)",
          en: "Is all speaking in the video in Korean? (English only as EN captions)"
        }
      },
      {
        id: "common-chk-1",
        text: {
          ko: "[필수] 짧은 훅(0–3초) 후 영상 시작 10초 이내에 YAMI 박스 언박싱이 시작되나요?",
          en: "[Required] After a short hook (0–3s), does the YAMI box unboxing start within the first 10 seconds?"
        }
      },
      {
        id: "common-chk-2",
        text: {
          ko: "[필수] 초반에 \"영상 끝까지 보면 $10 쿠폰 코드 있어요\"를 안내하고, 마지막에 쿠폰 코드를 공개했나요?",
          en: "[Required] Did you mention \"Watch till the end for a $10 coupon code!\" early on and reveal the code at the end?"
        }
      },
      {
        id: "common-chk-3",
        text: {
          ko: "[필수] 제품 기능과 함께 왜 YAMI에서 사야 하는지(가격 경쟁력, 빠른 배송, 다양한 셀렉션)를 자연스럽게 녹였나요?",
          en: "[Required] Alongside product features, did you naturally include why to buy on YAMI (pricing, fast shipping, wide product selection)?"
        }
      },
      {
        id: "common-chk-4",
        text: {
          ko: "[필수] YAMI 앱 화면 녹화에 검색 키워드(또는 카테고리 탐색)와 $10 신규 쿠폰 등록 방법이 포함되었나요?",
          en: "[Required] Does your YAMI app screen recording show the search keywords (or category browsing) and how to apply the $10 new-user coupon?"
        }
      },
      {
        id: "common-chk-5",
        text: {
          ko: "[선택] 댓글 이벤트를 진행하는 경우 Comment-to-DM 및 제휴 링크 설정을 확인했나요?",
          en: "[Optional] If running a comment event, did you verify your Comment-to-DM setup and affiliate link?"
        }
      }
    ]
  }
};
