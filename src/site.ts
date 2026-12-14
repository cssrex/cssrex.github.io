// 사이트 전체에서 쓰는 개인 정보. 여기만 고치면 모든 페이지에 반영됩니다.
export const site = {
  name: '최유완',
  role: '언리얼 엔진 신입 클라이언트 개발자',
  tagline: '플레이하는 사람과 만드는 사람 모두에게 추억을 남기는 게임을 만드는 개발자',
  email: 'cssrex2002@gmail.com',
  github: 'https://github.com/cssrex',
};

// 강점: 각 항목은 근거가 되는 프로젝트와 함께 적습니다. (link는 페이지가 생긴 뒤에만 넣기)
export const strengths = [
  {
    title: '여러 곳에서 재사용하는 공용 컴포넌트 설계',
    desc: '체력·쉴드를 다루는 스탯 컴포넌트를 몬스터가 상속해 확장하고, 인벤토리 컴포넌트를 캐릭터·상자·창고가 함께 쓰도록 설계했습니다.',
    project: 'Beyond Override',
    link: '/projects/beyond-override',
  },
  {
    title: '상황에 따라 바뀌는 동적 애니메이션',
    desc: '앉기·조준·무기 종류에 따라 Locomotion, 상하체 분리, 에임 오프셋이 바뀌도록 하고, 무기별 애니메이션을 데이터 에셋 하나로 교체할 수 있게 만들었습니다.',
    project: 'Beyond Override',
    link: '/projects/beyond-override',
  },
  {
    title: '서버 권한을 기준으로 한 멀티플레이 동기화',
    desc: '정보마다 상태 복제·Server RPC·Multicast를 구분해 쓰고, Steam 세션 생성부터 접속 실패 처리까지 직접 구현했습니다.',
    project: 'Party of Ice Cream!',
    link: '/projects/party-of-ice-cream',
  },
];

// 실제로 사용한 기술만 적습니다.
export const stack = [
  { label: '엔진', items: 'Unreal Engine 5.6' },
  { label: '언어', items: 'C++, Blueprint' },
  { label: '게임플레이', items: 'Gameplay Framework, Actor Component, Subsystem, Data Table, Data Asset' },
  { label: '애니메이션', items: 'Anim Instance, Blend Space, Aim Offset, Anim Montage, Control Rig(발 IK)' },
  { label: '네트워크', items: 'Replication, RPC, Online Subsystem Steam, Advanced Sessions' },
  { label: '협업', items: 'Git, GitHub, FigJam' },
];

export const education = [
  { name: '광운대학교 소프트웨어학부', period: '2021.03 ~ 2027.02 (졸업 예정)' },
];

export const training = [
  { name: '내일배움캠프 언리얼 트랙 10기', period: '2026.06 ~ 2027.02 (수료 예정)' },
  { name: 'SBS 게임아카데미 강남점 언리얼 엔진 과정', period: '2025.09 ~ 2026.03' },
];

export const intro = [
  '저는 추억을 남기는 게임을 만들고 싶은 개발자 최유완입니다.',
  '돌아보면 저는 게임에 고마운 점이 많습니다. 어릴 때는 부모님과 함께 게임을 하며 가까워졌고, 새 학년이나 처음 만난 사람들 사이에서 어색할 때도 게임 이야기가 첫 대화를 열어 주었습니다. 지금도 친구들과 수십 년 된 플래시 게임을 떠올리며 함께 웃곤 합니다.',
  '그래서 개발할 때도 "함께"를 중요하게 생각합니다. 여럿이 같이 즐기는 협동 멀티플레이 게임을 만들었고, 팀장으로서 매일 서로의 작업을 시연하고 구현 방식을 설명하는 스크럼을 운영했습니다.',
  '플레이어에게는 함께 플레이하던 순간이, 동료에게는 함께 만들던 순간이 시간이 지나도 웃으며 이야기할 수 있는 추억으로 남는 게임을 만들고 싶습니다.',
];
