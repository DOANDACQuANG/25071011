// Football Stars Hub - Modern Interactive JavaScript Engine

// 1. Language Translation Dictionary
const translations = {
    "vi": {
        "logo-text": "Stars Hub",
        "nav-home": "Trang chủ",
        "nav-players": "Cầu thủ",
        "nav-compare": "So sánh",
        "nav-guide": "Hướng dẫn GitHub",
        "hero-badge": "Cơ sở dữ liệu bóng đá đỉnh cao",
        "hero-title": "Khám phá và So sánh các Siêu sao Bóng đá hàng đầu",
        "hero-subtitle": "Tra cứu thông tin, phân tích chỉ số kỹ thuật chi tiết của các huyền thoại và ngôi sao đương đại hàng đầu thế giới.",
        "search-placeholder": "Tìm kiếm cầu thủ (ví dụ: Messi, Ronaldo, Son...)",
        "players-title": "Ngôi đền của các ngôi sao",
        "players-subtitle": "Bộ sưu tập các cầu thủ xuất sắc nhất thế giới với các thông tin chi tiết",
        "filter-all": "Tất cả",
        "filter-fw": "Tiền đạo (FW)",
        "filter-mf": "Tiền vệ (MF)",
        "filter-df": "Hậu vệ (DF)",
        "filter-gk": "Thủ môn (GK)",
        "compare-title": "So sánh Chỉ số Đối đầu",
        "compare-subtitle": "Lựa chọn 2 cầu thủ để so sánh trực quan các chỉ số kỹ thuật quan trọng",
        "compare-player-1": "Cầu thủ thứ nhất",
        "compare-player-2": "Cầu thủ thứ hai",
        "guide-title": "Hướng dẫn Tải lên GitHub & Host Web miễn phí",
        "guide-subtitle": "Đưa dự án này của bạn lên internet hoàn toàn miễn phí bằng GitHub Pages",
        "tab-cli": "Dùng Git CLI (Dòng lệnh)",
        "tab-web": "Dùng GitHub Web (Không code)",
        "modal-title-bio": "Tiểu sử",
        "modal-title-stats": "Chỉ số chi tiết",
        "modal-title-achieve": "Thành tựu chính",
        "btn-details": "Xem chi tiết",
        "pos-fw": "Tiền đạo",
        "pos-mf": "Tiền vệ",
        "pos-df": "Hậu vệ",
        "pos-gk": "Thủ môn",
        "stat-pac": "Tốc độ",
        "stat-sho": "Sút bóng",
        "stat-pas": "Chuyền bóng",
        "stat-dri": "Rê bóng",
        "stat-def": "Phòng ngự",
        "stat-phy": "Thể lực",
        // Steps CLI
        "guide-cli-s1-title": "Tạo Repository mới trên GitHub",
        "guide-cli-s1-desc": "Truy cập github.com, đăng nhập tài khoản. Nhấn nút 'New' (Mới) để tạo một repository mới. Đặt tên kho lưu trữ tùy ý (ví dụ: football-stars), chọn chế độ Public (Công khai) và KHÔNG tích chọn tạo file README hay .gitignore.",
        "guide-cli-s2-title": "Khởi tạo Git và Commit mã nguồn tại máy tính",
        "guide-cli-s2-desc": "Mở terminal/cmd tại thư mục chứa code của bạn, và chạy chuỗi lệnh sau để khởi tạo git cục bộ:",
        "guide-cli-s3-title": "Liên kết và Đẩy code lên GitHub",
        "guide-cli-s3-desc": "Sao chép dòng lệnh liên kết từ trang GitHub repository bạn vừa tạo và chạy lệnh sau (thay thế URL bằng link repo của bạn):",
        "guide-cli-s4-title": "Kích hoạt trang web (GitHub Pages)",
        "guide-cli-s4-desc": "Tại kho lưu trữ của bạn trên GitHub: Vào Settings (Cài đặt) -> Pages (Trang). Ở mục 'Build and deployment', chọn Source là 'Deploy from a branch', chọn branch là 'main' và thư mục '/root'. Nhấn Save (Lưu). Chờ 1-2 phút, bạn sẽ nhận được đường link trang web hoạt động trực tiếp!",
        // Steps Web
        "guide-web-s1-title": "Tạo Repository mới và chọn Add Files",
        "guide-web-s1-desc": "Truy cập github.com và tạo repository mới. Tích chọn 'Add a README file' để khởi tạo kho chứa ngay lập tức. Sau đó, nhấn vào nút 'Add file' -> Chọn 'Upload files'.",
        "guide-web-s2-title": "Kéo thả các tệp tin của bạn",
        "guide-web-s2-desc": "Kéo và thả các tệp tin trong máy của bạn (index.html, style.css, script.js) trực tiếp vào vùng tải lên của trình duyệt. Nhấn 'Commit changes' (Xác nhận thay đổi) ở bên dưới để lưu file lên GitHub.",
        "guide-web-s3-title": "Cấu hình GitHub Pages",
        "guide-web-s3-desc": "Chuyển sang tab Settings (Cài đặt) của repository -> Chọn menu Pages (Trang) ở thanh bên trái. Đảm bảo nhánh chạy là 'main' và nhấn Save. GitHub sẽ tự động tạo URL trang web cho bạn."
    },
    "en": {
        "logo-text": "Stars Hub",
        "nav-home": "Home",
        "nav-players": "Players",
        "nav-compare": "Compare",
        "nav-guide": "GitHub Guide",
        "hero-badge": "Ultimate Football Database",
        "hero-title": "Explore & Compare World-Class Players",
        "hero-subtitle": "Search, analyze, and compare stats of football legends and active global superstars.",
        "search-placeholder": "Search players (e.g. Messi, Ronaldo, Son...)",
        "players-title": "Hall of Football Stars",
        "players-subtitle": "Curated collection of the world's best football players with comprehensive metrics.",
        "filter-all": "All",
        "filter-fw": "Forwards (FW)",
        "filter-mf": "Midfielders (MF)",
        "filter-df": "Defenders (DF)",
        "filter-gk": "Goalkeepers (GK)",
        "compare-title": "Head-to-Head Comparison",
        "compare-subtitle": "Select any two players to compare their core performance attributes visually.",
        "compare-player-1": "First Player",
        "compare-player-2": "Second Player",
        "guide-title": "How to Upload to GitHub & Host Website Free",
        "guide-subtitle": "Launch your project live on the internet using GitHub Pages completely free.",
        "tab-cli": "Using Git CLI (Command Line)",
        "tab-web": "Using GitHub Web (No Code)",
        "modal-title-bio": "Biography",
        "modal-title-stats": "Detailed Stats",
        "modal-title-achieve": "Key Achievements",
        "btn-details": "View Details",
        "pos-fw": "Forward",
        "pos-mf": "Midfielder",
        "pos-df": "Defender",
        "pos-gk": "Goalkeeper",
        "stat-pac": "Pace",
        "stat-sho": "Shooting",
        "stat-pas": "Passing",
        "stat-dri": "Dribbling",
        "stat-def": "Defending",
        "stat-phy": "Physicality",
        // Steps CLI
        "guide-cli-s1-title": "Create a New Repository on GitHub",
        "guide-cli-s1-desc": "Go to github.com and log in. Click 'New' to create a repository. Enter any repository name (e.g., football-stars), set it to 'Public', and do NOT select Initialize with README or .gitignore.",
        "guide-cli-s2-title": "Initialize Git & Commit Locally",
        "guide-cli-s2-desc": "Open terminal/cmd inside your local code directory and run the following commands to initialize git:",
        "guide-cli-s3-title": "Link Remote Repository & Push Code",
        "guide-cli-s3-desc": "Copy the remote URL of your GitHub repository and run these commands (replace the URL with yours):",
        "guide-cli-s4-title": "Activate GitHub Pages Hosting",
        "guide-cli-s4-desc": "On your GitHub repository, go to Settings -> Pages. In the 'Build and deployment' section, select Source as 'Deploy from a branch', choose the 'main' branch and folder '/root', then click Save. Wait 1-2 minutes for your live website URL!",
        // Steps Web
        "guide-web-s1-title": "Create Repository & Click Add Files",
        "guide-web-s1-desc": "Go to github.com and create a new repository. Check 'Add a README file' to initialize it instantly. Then, click 'Add file' -> Select 'Upload files'.",
        "guide-web-s2-title": "Drag & Drop Your Project Files",
        "guide-web-s2-desc": "Drag and drop your local files (index.html, style.css, script.js) into the upload area. Click 'Commit changes' at the bottom to save files to GitHub.",
        "guide-web-s3-title": "Configure GitHub Pages",
        "guide-web-s3-desc": "Go to Settings of your repository -> Choose Pages on the left sidebar. Make sure the branch is 'main' and click Save. GitHub will automatically deploy your page to a custom URL."
    },
    "ko": {
        "logo-text": "스타 허브",
        "nav-home": "홈",
        "nav-players": "선수 정보",
        "nav-compare": "능력치 비교",
        "nav-guide": "깃허브 가이드",
        "hero-badge": "궁극의 축구 데이터베이스",
        "hero-title": "세계 최고 수준의 축구 선수 탐색 및 비교",
        "hero-subtitle": "전설적인 선수들과 활약 중인 월드 스타들의 기술 분석과 능력치를 비교해 보세요.",
        "search-placeholder": "선수 검색 (예: 메시, 호날두, 손흥민...)",
        "players-title": "축구 영웅의 명예의 전당",
        "players-subtitle": "정밀 분석된 능력치 카드로 구성된 월드 클래스 축구선수 컬렉션입니다.",
        "filter-all": "전체",
        "filter-fw": "공격수 (FW)",
        "filter-mf": "미드필더 (MF)",
        "filter-df": "수비수 (DF)",
        "filter-gk": "골키퍼 (GK)",
        "compare-title": "능력치 맞대결 비교",
        "compare-subtitle": "두 선수를 직접 선택하여 다각적인 기량을 시각적으로 비교해 보세요.",
        "compare-player-1": "첫 번째 선수",
        "compare-player-2": "두 번째 선수",
        "guide-title": "깃허브 업로드 및 무료 호스팅 안내",
        "guide-subtitle": "깃허브 페이지를 활용하여 코딩한 웹 사이트를 전 세계에 무료로 배포해 보세요.",
        "tab-cli": "Git CLI 사용 (명령행)",
        "tab-web": "깃허브 웹 사용 (비코드 방식)",
        "modal-title-bio": "선수 소개",
        "modal-title-stats": "세부 능력치",
        "modal-title-achieve": "주요 수상 경력",
        "btn-details": "상세 보기",
        "pos-fw": "공격수",
        "pos-mf": "미드필더",
        "pos-df": "수비수",
        "pos-gk": "골키퍼",
        "stat-pac": "속도",
        "stat-sho": "슈팅",
        "stat-pas": "패스",
        "stat-dri": "드리블",
        "stat-def": "수비",
        "stat-phy": "피지컬",
        // Steps CLI
        "guide-cli-s1-title": "깃허브 새 저장소(Repository) 생성",
        "guide-cli-s1-desc": "github.com에 로그인 후 'New' 버튼을 누릅니다. 저장소 이름을 정하고(예: football-stars), 'Public'으로 설정하되, README나 .gitignore 초기화 파일 체크박스는 해제해 둡니다.",
        "guide-cli-s2-title": "로컬 Git 초기화 및 첫 커밋",
        "guide-cli-s2-desc": "코드가 포함된 폴더에서 터미널/cmd 창을 연 후 다음 명령어를 실행하여 로컬 Git 초기화를 완료하십시오:",
        "guide-cli-s3-title": "깃허브 원격 주소 연결 및 푸시",
        "guide-cli-s3-desc": "새로 개설된 깃허브 원격 주소를 복사하여 아래 코드와 함께 터미널에 적용해 푸시합니다 (USERNAME 영역 본인 계정으로 대체):",
        "guide-cli-s4-title": "깃허브 페이지 호스팅 활성화",
        "guide-cli-s4-desc": "깃허브 저장소 페이지의 Settings -> Pages로 이동합니다. 'Build and deployment' 영역의 Branch를 'main' 브랜치와 '/root' 폴더로 지정하고 Save를 누르십시오. 1-2분 뒤 웹 주소가 생성됩니다!",
        // Steps Web
        "guide-web-s1-title": "저장소 생성 및 파일 업로드 선택",
        "guide-web-s1-desc": "github.com에서 새 저장소를 생성할 때 'Add a README file'을 체크하여 즉시 초기화한 후, 화면 우측 상단 'Add file' -> 'Upload files'를 클릭합니다.",
        "guide-web-s2-title": "프로젝트 파일 드래그 앤 드롭",
        "guide-web-s2-desc": "로컬 폴더 내의 index.html, style.css, script.js 파일들을 브라우저 내의 업로드 영역으로 드래그해 옮깁니다. 하단 'Commit changes' 버튼을 눌러 파일을 저장합니다.",
        "guide-web-s3-title": "깃허브 페이지 설정 적용",
        "guide-web-s3-desc": "리포지토리 내의 Settings -> 왼쪽 탭의 Pages로 진입합니다. 배포 브랜치를 'main'으로 두고 Save 버튼을 누르면 자동으로 고유 무료 도메인 주소가 발행됩니다."
    }
};

// 2. Players Database
const players = [
    {
        id: "messi",
        name: "Lionel Messi",
        emoji: "🐐",
        position: "FW",
        nationality: {
            "vi": "Argentina",
            "en": "Argentina",
            "ko": "아르헨티나"
        },
        team: "Inter Miami / Argentina",
        stats: {
            pac: 81,
            sho: 90,
            pas: 93,
            dri: 94,
            def: 35,
            phy: 65
        },
        bio: {
            "vi": "Lionel Messi là một trong những cầu thủ vĩ đại nhất mọi thời đại. Anh sở hữu kỹ năng rê bóng xuất chúng, khả năng kiến tạo thiên tài và ghi bàn thượng hạng. Messi đã giành kỷ lục 8 Quả bóng vàng và hoàn tất bộ sưu tập danh hiệu cùng đội tuyển Argentina tại World Cup 2022.",
            "en": "Lionel Messi is widely regarded as one of the greatest football players of all time. Known for his dribbling, creative vision, and goalscoring records, Messi has won a record 8 Ballon d'Or awards and captained Argentina to victory in the 2022 World Cup.",
            "ko": "리오넬 메시(Lionel Messi)는 역대 가장 위대한 축구 선수 중 한 명으로 꼽힙니다. 독보적인 드리블 기술, 천재적인 플레이메이킹, 놀라운 골 결정력을 자랑하며 역대 최다인 8회의 발롱도르를 수상하고 2022년 월드컵 아르헨티나 우승을 견인했습니다."
        },
        achievements: {
            "vi": ["8x Quả bóng Vàng", "Vô địch World Cup 2022", "4x Champions League", "10x La Liga"],
            "en": ["8x Ballon d'Or", "World Cup Winner 2022", "4x Champions League", "10x La Liga"],
            "ko": ["발롱도르 8회 수상", "2022 월드컵 우승", "챔피언스리그 4회 우승", "라리가 10회 우승"]
        }
    },
    {
        id: "ronaldo",
        name: "Cristiano Ronaldo",
        emoji: "⚡",
        position: "FW",
        nationality: {
            "vi": "Bồ Đào Nha",
            "en": "Portugal",
            "ko": "포르투갈"
        },
        team: "Al Nassr / Portugal",
        stats: {
            pac: 86,
            sho: 92,
            pas: 80,
            dri: 81,
            def: 32,
            phy: 78
        },
        bio: {
            "vi": "Cristiano Ronaldo là biểu tượng của sự bền bỉ và ý chí vươn lên vượt bậc. Anh là cầu thủ ghi nhiều bàn thắng nhất lịch sử bóng đá chuyên nghiệp cấp câu lạc bộ và đội tuyển quốc gia, giành 5 Quả bóng vàng và vô địch Champions League 5 lần.",
            "en": "Cristiano Ronaldo is an icon of athleticism and work ethic. He holds the record for most official goals scored in football history, having claimed 5 Ballon d'Or titles, 5 Champions Leagues, and leading Portugal to Euro 2016 victory.",
            "ko": "크리스티아누 호날두(Cristiano Ronaldo)는 철저한 자기관리와 득점력의 상징입니다. 역대 프로 및 국가대표 공식 경기 최다 골 기록 보유자이며, 5회의 발롱도르, 5회의 UEFA 챔피언스리그 우승을 차지하고 포르투갈의 유로 2016 우승을 이끌었습니다."
        },
        achievements: {
            "vi": ["5x Quả bóng Vàng", "Vô địch Euro 2016", "5x Champions League", "Vua phá lưới mọi thời đại"],
            "en": ["5x Ballon d'Or", "Euro 2016 Winner", "5x Champions League", "All-Time Top Scorer"],
            "ko": ["발롱도르 5회 수상", "유로 2016 우승", "챔피언스리그 5회 우승", "역대 최다 득점자"]
        }
    },
    {
        id: "son",
        name: "Son Heung-min",
        emoji: "🇰🇷",
        position: "FW",
        nationality: {
            "vi": "Hàn Quốc",
            "en": "South Korea",
            "ko": "대한민국"
        },
        team: "Tottenham Hotspur / South Korea",
        stats: {
            pac: 89,
            sho: 88,
            pas: 82,
            dri: 85,
            def: 40,
            phy: 70
        },
        bio: {
            "vi": "Son Heung-min là cầu thủ bóng đá châu Á xuất sắc nhất lịch sử tại Ngoại hạng Anh. Anh là người châu Á đầu tiên giành danh hiệu Chiếc giày vàng giải Ngoại hạng Anh mùa giải 2021-22 và là đội trưởng huyền thoại của Tottenham Hotspur.",
            "en": "Son Heung-min is widely recognized as the greatest Asian footballer in Premier League history. He became the first Asian player to win the Premier League Golden Boot (2021-22 season) and captains both Tottenham and South Korea.",
            "ko": "손흥민(Son Heung-min)은 프리미어리그 역사상 가장 성공한 아시아 축구 선수입니다. 아시아 선수 최초로 EPL 득점왕(2021-22 시즌)에 올랐으며 토트넘 홋스퍼와 대한민국 축구 국가대표팀의 주장이자 상징적인 에이스입니다."
        },
        achievements: {
            "vi": ["Chiếc giày Vàng Premier League 2021-22", "Giải thưởng Puskas FIFA 2020", "Huy chương Vàng Asian Games", "10x Cầu thủ xuất sắc nhất châu Á"],
            "en": ["PL Golden Boot 2021-22", "FIFA Puskas Award 2020", "Asian Games Gold Medal", "10x Best Footballer in Asia"],
            "ko": ["EPL 득점왕 (21-22)", "FIFA 푸스카스상 (2020)", "아시안게임 금메달", "아시아 베스트 풋볼러 10회 선정"]
        }
    },
    {
        id: "debruyne",
        name: "Kevin De Bruyne",
        emoji: "🎯",
        position: "MF",
        nationality: {
            "vi": "Bỉ",
            "en": "Belgium",
            "ko": "벨기에"
        },
        team: "Manchester City / Belgium",
        stats: {
            pac: 72,
            sho: 82,
            pas: 95,
            dri: 87,
            def: 65,
            phy: 75
        },
        bio: {
            "vi": "Kevin De Bruyne được đánh giá là một trong những tiền vệ kiến thiết tài ba nhất thế hệ của mình. Khả năng chuyền bóng siêu phàm cùng tư duy chiến thuật nhạy bén giúp anh trở thành trái tim trong lối chơi của Man City dưới thời Pep Guardiola.",
            "en": "Kevin De Bruyne is widely regarded as one of the best midfielders in modern football. Famous for his elite passing vision and long-range shooting, he has been the central engine for Manchester City's dominant title-winning runs.",
            "ko": "케빈 더 브라위너(Kevin De Bruyne)는 동세대 최고의 패스 마스터이자 미드필더입니다. 탁월한 시야와 킥 정확도로 맨체스터 시티의 다수 프리미어리그 우승과 역사적인 트레블 달성을 진두지휘한 플레이메이커입니다."
        },
        achievements: {
            "vi": ["Cúp C1 Champions League 2022-23", "6x Vô địch Premier League", "2x Cầu thủ Ngoại hạng Anh xuất sắc nhất năm", "Cầu thủ kiến tạo vĩ đại"],
            "en": ["Champions League Winner 22-23", "6x Premier League Champion", "2x PL Player of the Season", "Playmaker of the Decade"],
            "ko": ["UEFA 챔피언스리그 우승 (22-23)", "EPL 우승 6회", "EPL 올해의 선수 2회 선정", "어시스트 마왕"]
        }
    },
    {
        id: "vandijk",
        name: "Virgil van Dijk",
        emoji: "🧱",
        position: "DF",
        nationality: {
            "vi": "Hà Lan",
            "en": "Netherlands",
            "ko": "네덜란드"
        },
        team: "Liverpool / Netherlands",
        stats: {
            pac: 78,
            sho: 60,
            pas: 71,
            dri: 72,
            def: 92,
            phy: 88
        },
        bio: {
            "vi": "Virgil van Dijk là một trong những trung vệ đẳng cấp hàng đầu thế giới. Sở hữu thể hình hộ pháp, tư duy phán đoán nhạy bén và kỹ năng không chiến tuyệt vời, anh đã biến hàng thủ Liverpool thành pháo đài vững chãi giành danh hiệu Premier League và Cúp C1.",
            "en": "Virgil van Dijk is a world-class center-back known for his strength, leadership, and aerial ability. He won the UEFA Men's Player of the Year award and was instrumental in bringing Liverpool their Premier League and Champions League titles.",
            "ko": "버질 반 다이크(Virgil van Dijk)는 세계 최고의 센터백 중 한 명입니다. 강력한 피지컬, 빠른 주력, 탁월한 예측 수비력으로 리버풀의 수비진을 안정시켰으며 UEFA 올해의 선수를 수상한 최초의 수비수입니다."
        },
        achievements: {
            "vi": ["Cầu thủ xuất sắc nhất năm UEFA 2019", "Vô địch Champions League 2018-19", "Vô địch Premier League 2019-20", "Đội trưởng ĐTQG Hà Lan"],
            "en": ["UEFA Men's Player of the Year 2019", "Champions League Winner 2018-19", "Premier League Winner 2019-20", "Netherlands Captain"],
            "ko": ["UEFA 올해의 선수 (2019)", "챔피언스리그 우승 (18-19)", "프리미어리그 우승 (19-20)", "네덜란드 국가대표팀 주장"]
        }
    },
    {
        id: "neuer",
        name: "Manuel Neuer",
        emoji: "🧤",
        position: "GK",
        nationality: {
            "vi": "Đức",
            "en": "Germany",
            "ko": "독일"
        },
        team: "Bayern Munich / Germany",
        stats: {
            pac: 60,
            sho: 45,
            pas: 91,
            dri: 89, // treating as reflexes/dribble rating
            def: 50,
            phy: 85
        },
        bio: {
            "vi": "Manuel Neuer đã định nghĩa lại khái niệm thủ môn trong bóng đá hiện đại bằng phong cách chơi 'Sweeper-Keeper' độc đáo. Anh sở hữu phản xạ phản xạ xuất thần, kỹ năng dùng chân như một tiền vệ thực thụ và là nhà vô địch World Cup 2014.",
            "en": "Manuel Neuer revolutionized the goalkeeper role with his unique 'sweeper-keeper' playing style. Known for his quick reflexes, distribution, and sweep clearances, he won the 2014 World Cup and multiple Champions Leagues with Bayern Munich.",
            "ko": "마누엘 노이어(Manuel Neuer)는 골키퍼 포지션을 새롭게 정의한 '스위퍼 키퍼'의 창시자입니다. 넓은 수비 범위, 압도적인 반사 신경 및 웬만한 필드 플레이어 수준의 빌드업 킥력을 앞세워 2014 월드컵과 바이에른 뮌헨의 트레블 2회를 일궈냈습니다."
        },
        achievements: {
            "vi": ["Vô địch World Cup 2014", "Găng tay vàng World Cup 2014", "2x Vô địch Champions League", "5x Thủ môn xuất sắc nhất thế giới IFFHS"],
            "en": ["World Cup Winner 2014", "World Cup Golden Glove 2014", "2x Champions League Winner", "5x IFFHS World's Best Goalkeeper"],
            "ko": ["2014 월드컵 우승", "2014 월드컵 골든글러브", "챔피언스리그 우승 2회", "IFFHS 최우수 골키퍼 5회 수상"]
        }
    }
];

// 3. Application State
let currentLang = "vi";
let activeFilter = "all";
let searchQuery = "";

// 4. Initial Launch Sequence
document.addEventListener("DOMContentLoaded", () => {
    // Detect system language if preferred
    setupLanguageSelector();
    setupFilters();
    setupSearch();
    setupComparison();
    setupGithubGuide();
    setupScrollHeader();
    
    // Render default view
    renderPlayers();
    translatePage(currentLang);
});

// 5. Header scroll visual behavior
function setupScrollHeader() {
    const header = document.getElementById("main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// 6. Language selector setup & action
function setupLanguageSelector() {
    const langBtn = document.getElementById("lang-select-btn");
    const dropdown = document.getElementById("lang-dropdown");
    const currentLangText = document.getElementById("current-lang-text");
    
    langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("show");
    });
    
    document.addEventListener("click", () => {
        dropdown.classList.remove("show");
    });
    
    const options = dropdown.querySelectorAll(".lang-option");
    options.forEach(opt => {
        opt.addEventListener("click", (e) => {
            const lang = opt.getAttribute("data-lang");
            currentLang = lang;
            
            // Set UI active style
            options.forEach(o => o.classList.remove("active"));
            opt.classList.add("active");
            
            // Update button label
            currentLangText.textContent = opt.textContent;
            
            // Re-render and Translate
            translatePage(currentLang);
            renderPlayers();
            updateComparisonChart();
            
            dropdown.classList.remove("show");
        });
    });
}

// 7. Translator core function
function translatePage(lang) {
    const dict = translations[lang];
    if (!dict) return;
    
    // Update document HTML language attribute
    document.documentElement.lang = lang;
    
    // Translate normal i18n nodes
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });
    
    // Translate inputs placeholders
    const inputs = document.querySelectorAll("[data-i18n-placeholder]");
    inputs.forEach(input => {
        const key = input.getAttribute("data-i18n-placeholder");
        if (dict[key]) {
            input.setAttribute("placeholder", dict[key]);
        }
    });
}

// 8. Filters initialization
function setupFilters() {
    const container = document.getElementById("filters-container");
    const btns = container.querySelectorAll(".filter-btn");
    
    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.getAttribute("data-filter");
            renderPlayers();
        });
    });
}

// 9. Search Input setup
function setupSearch() {
    const input = document.getElementById("search-input");
    const btn = document.getElementById("search-btn");
    
    const triggerSearch = () => {
        searchQuery = input.value.trim().toLowerCase();
        renderPlayers();
    };
    
    input.addEventListener("input", triggerSearch);
    btn.addEventListener("click", triggerSearch);
}

// 10. Player list rendering engine
function renderPlayers() {
    const grid = document.getElementById("players-grid");
    grid.innerHTML = "";
    
    const filtered = players.filter(p => {
        // filter by category
        const matchesCategory = activeFilter === "all" || p.position === activeFilter;
        // filter by query matching name, team or nationality
        const nameMatch = p.name.toLowerCase().includes(searchQuery);
        const teamMatch = p.team.toLowerCase().includes(searchQuery);
        const nationMatch = p.nationality[currentLang].toLowerCase().includes(searchQuery);
        
        return matchesCategory && (nameMatch || teamMatch || nationMatch);
    });
    
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem 0; color: var(--text-muted);">
                <i class="fa-solid fa-face-frown" style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--accent-cyan);"></i>
                <p>${currentLang === 'vi' ? 'Không tìm thấy cầu thủ phù hợp!' : currentLang === 'en' ? 'No players found matching your criteria.' : '일치하는 선수를 찾을 수 없습니다.'}</p>
            </div>
        `;
        return;
    }
    
    filtered.forEach(p => {
        const card = document.createElement("div");
        card.className = "player-card";
        
        // Dynamic labels based on selected language
        const dict = translations[currentLang];
        const posText = dict["pos-" + p.position.toLowerCase()] || p.position;
        const btnText = dict["btn-details"] || "Details";
        
        const pacLabel = dict["stat-pac"];
        const shoLabel = dict["stat-sho"];
        const pasLabel = dict["stat-pas"];
        const driLabel = dict["stat-dri"];
        
        card.innerHTML = `
            <div class="card-img-container">
                <div class="player-img-placeholder">${p.emoji}</div>
                <div class="player-badge">
                    <i class="fa-solid fa-shield-halved"></i>
                    <span>${posText}</span>
                </div>
            </div>
            <div class="player-card-content">
                <div class="player-meta">
                    <span>${p.team}</span>
                    <span>${p.nationality[currentLang]}</span>
                </div>
                <h3 class="player-name">${p.name}</h3>
                
                <div class="quick-stats">
                    <div class="stat-item">
                        <div class="stat-value">${p.stats.pac}</div>
                        <div class="stat-label">${pacLabel}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${p.stats.sho}</div>
                        <div class="stat-label">${shoLabel}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${p.stats.pas}</div>
                        <div class="stat-label">${pasLabel}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${p.stats.dri}</div>
                        <div class="stat-label">${driLabel}</div>
                    </div>
                </div>
                
                <button class="card-action-btn" onclick="openDetails('${p.id}')">
                    <span>${btnText}</span>
                    <i class="fa-solid fa-arrow-right-long"></i>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 11. Modal window trigger logic
function openDetails(playerId) {
    const p = players.find(player => player.id === playerId);
    if (!p) return;
    
    const modal = document.getElementById("player-modal");
    const dict = translations[currentLang];
    
    // Fill text header
    const posText = dict["pos-" + p.position.toLowerCase()] || p.position;
    document.getElementById("modal-player-meta").textContent = `${posText} | ${p.nationality[currentLang]} (${p.team})`;
    document.getElementById("modal-player-name").textContent = `${p.emoji} ${p.name}`;
    
    // Bio
    document.getElementById("modal-player-bio").textContent = p.bio[currentLang];
    
    // Achievements list
    const achieveContainer = document.getElementById("modal-player-achievements");
    achieveContainer.innerHTML = "";
    p.achievements[currentLang].forEach(ach => {
        const item = document.createElement("div");
        item.className = "achievement-badge";
        item.innerHTML = `<i class="fa-solid fa-trophy"></i> <span>${ach}</span>`;
        achieveContainer.appendChild(item);
    });
    
    // Detail progress bar stats
    const statsContainer = document.getElementById("modal-player-stats");
    statsContainer.innerHTML = "";
    
    const statLabelsMap = {
        pac: dict["stat-pac"],
        sho: dict["stat-sho"],
        pas: dict["stat-pas"],
        dri: dict["stat-dri"],
        def: dict["stat-def"],
        phy: dict["stat-phy"]
    };
    
    Object.keys(p.stats).forEach(statKey => {
        const value = p.stats[statKey];
        const labelName = statLabelsMap[statKey];
        
        const row = document.createElement("div");
        row.className = "stat-row-detail";
        row.innerHTML = `
            <div class="stat-label-detail">
                <span>${labelName}</span>
                <span>${value}</span>
            </div>
            <div class="stat-progress-bar">
                <div class="stat-progress-fill" style="width: 0%"></div>
            </div>
        `;
        statsContainer.appendChild(row);
        
        // Trigger width animation on next animation frame
        setTimeout(() => {
            row.querySelector(".stat-progress-fill").style.width = `${value}%`;
        }, 100);
    });
    
    // Open modal
    modal.classList.add("open");
    document.body.style.overflow = "hidden"; // disable body scroll
    
    // Setup close listeners
    const closeBtn = document.getElementById("modal-close");
    const closeModal = () => {
        modal.classList.remove("open");
        document.body.style.overflow = ""; // restore body scroll
    };
    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };
}

// 12. Player Comparison Setup & Logic
function setupComparison() {
    const sel1 = document.getElementById("player-select-1");
    const sel2 = document.getElementById("player-select-2");
    
    // Populate dropdown selectors
    const populateDropdowns = () => {
        sel1.innerHTML = "";
        sel2.innerHTML = "";
        
        players.forEach((p, idx) => {
            const opt1 = document.createElement("option");
            opt1.value = p.id;
            opt1.textContent = `${p.emoji} ${p.name}`;
            sel1.appendChild(opt1);
            
            const opt2 = document.createElement("option");
            opt2.value = p.id;
            opt2.textContent = `${p.emoji} ${p.name}`;
            // default second player is different
            if (idx === 1) opt2.selected = true;
            sel2.appendChild(opt2);
        });
    };
    
    populateDropdowns();
    updateComparisonChart();
    
    sel1.addEventListener("change", updateComparisonChart);
    sel2.addEventListener("change", updateComparisonChart);
}

function updateComparisonChart() {
    const sel1 = document.getElementById("player-select-1");
    const sel2 = document.getElementById("player-select-2");
    
    const p1 = players.find(p => p.id === sel1.value);
    const p2 = players.find(p => p.id === sel2.value);
    if (!p1 || !p2) return;
    
    const chartContainer = document.getElementById("compare-chart");
    chartContainer.innerHTML = "";
    
    const dict = translations[currentLang];
    
    const statsList = [
        { key: 'pac', label: dict['stat-pac'] },
        { key: 'sho', label: dict['stat-sho'] },
        { key: 'pas', label: dict['stat-pas'] },
        { key: 'dri', label: dict['stat-dri'] },
        { key: 'def', label: dict['stat-def'] },
        { key: 'phy', label: dict['stat-phy'] }
    ];
    
    statsList.forEach(item => {
        const val1 = p1.stats[item.key];
        const val2 = p2.stats[item.key];
        
        const row = document.createElement("div");
        row.className = "chart-row";
        
        row.innerHTML = `
            <div class="chart-header">
                <span class="val-left">${val1}</span>
                <span class="chart-label">${item.label}</span>
                <span class="val-right">${val2}</span>
            </div>
            <div class="chart-bar-wrap">
                <div class="chart-fill-left" style="width: 0%"></div>
                <div class="chart-fill-right" style="width: 0%"></div>
            </div>
        `;
        
        chartContainer.appendChild(row);
        
        // Delay setting the widths so they slide out gracefully
        setTimeout(() => {
            const barLeft = row.querySelector(".chart-fill-left");
            const barRight = row.querySelector(".chart-fill-right");
            
            // Calculate proportional widths (capped relative to 100 max rating)
            barLeft.style.width = `${val1 / 2}%`;
            barRight.style.width = `${val2 / 2}%`;
        }, 100);
    });
}

// 13. GitHub Deployment Guides Tabs switcher
function setupGithubGuide() {
    const tabs = document.querySelectorAll(".guide-tab-btn");
    
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const target = tab.getAttribute("data-tab");
            
            document.getElementById("panel-terminal").classList.remove("active");
            document.getElementById("panel-web").classList.remove("active");
            
            document.getElementById(`panel-${target}`).classList.add("active");
        });
    });
}

// 14. Clipboard Copy Utility
function copyCode(elementId) {
    const codeEl = document.getElementById(elementId);
    if (!codeEl) return;
    
    const textToCopy = codeEl.textContent;
    navigator.clipboard.writeText(textToCopy).then(() => {
        const alertMsg = currentLang === 'vi' ? 'Đã sao chép vào bộ nhớ tạm!' : currentLang === 'en' ? 'Copied to clipboard!' : '클립보드에 복사되었습니다!';
        alert(alertMsg);
    }).catch(err => {
        console.error("Failed to copy code: ", err);
    });
}

// Global hook for modal opener in static html onclick
window.openDetails = openDetails;
window.copyCode = copyCode;
