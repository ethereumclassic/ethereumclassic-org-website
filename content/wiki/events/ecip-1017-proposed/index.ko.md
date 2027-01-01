---
title: ECIP-1017 통화 정책 제안
summary: 2016-11-20에 Matthew Mazur가 ECIP-1017을 작성했습니다. 이 제안은 ETC의 블록 보상을 5,000,000블록마다 20%씩 줄이고 공급량을 2억 1,070만 ETC 이하로 제한합니다.
caption: 5M20 발행 일정이 제안됨.
translation: machine
---

[[matthew-mazur]]는 2016-11-20에 [[ecip-1017]]을 작성했고([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)), 다음 날 05:35 UTC에 ethereumproject ECIPs 저장소에 풀 리퀘스트 20으로 올렸습니다([GitHub](https://github.com/ethereumproject/ECIPs/pull/20)). 당시 ETC는 블록당 고정 5 ETC에 엉클 보상을 더해 지급했으며, 이 구조는 "영구히 지속되도록" 되어 있었습니다. 이 제안은 체인을 5,000,000블록의 시대(era)로 나누고 새 시대에 들어설 때마다 모든 보상을 20% 줄이므로, 2번째 시대에는 블록 보상이 4 ETC로 내려갑니다. 모든 블록에 엉클 두 개가 영원히 포함되더라도 공급량은 2억 1,070만 ETC를 넘지 않습니다([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)).

이 제안은 공급 일정에 관한 논쟁에서 나왔습니다. 2016-10-31에 [[carlos-graterol]]은 Snaproll이 앞서 내놓은 두 가지 안, 즉 300만 블록마다 10% 삭감하는 안과 600만 블록마다 20% 삭감하는 안을 정리했으며, 둘 다 2억 1,000만 ETC에 가까운 상한을 목표로 했습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-31-monetary-policy)). 2016-11-22의 뉴스레터는 "@Snaproll의" 제안이 "이제 ECIP-1017로 정식 공개되었다"고 알리고 독자들에게 Slack의 #monetary_policy 채널을 안내했습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2016-11-22-newsletter)). 이 풀 리퀘스트는 2017-01-19에 병합되었습니다([GitHub](https://github.com/ethereumproject/ECIPs/pull/20)).
