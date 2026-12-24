export type Lang = 'vi' | 'en'

export interface Project {
  name: string
  client: string
  years: string
  problem: string
  points: string[]
  tech: string
}

export interface Content {
  skip: string
  switchLabel: string
  name: string
  jobTitle: string
  headline: string
  navLabel: string
  aboutTitle: string
  about: string[]
  photoAlt: string
  problemLabel: string
  doneLabel: string
  workTitle: string
  workNote: string
  aiTitle: string
  aiProjects: Project[]
  webTitle: string
  webProjects: Project[]
  skillsTitle: string
  skills: [group: string, items: string][]
  contactTitle: string
  contactText: string
  sourceLabel: string
  education: string
}

const vi: Content = {
  skip: 'Đến nội dung chính',
  switchLabel: 'English',
  headline: 'Tôi phát triển AI agent và ứng\u00a0dụng web cho doanh\u00a0nghiệp',
  name: 'Nguyễn An Ninh',
  jobTitle: 'AI & Full-\u2060stack Developer',
  navLabel: 'Các phần trong trang',
  aboutTitle: 'Giới thiệu',
  about: [
    'Tôi có 6 năm kinh nghiệm làm web với React, TypeScript và .NET, đã tham gia 20 dự án trong các ngành sản xuất, y tế, bảo hiểm và hàng không. Gần đây tôi tập trung vào AI agent và đưa AI vào những hệ thống khách hàng đang dùng.',
    'Tôi cũng dùng AI hằng ngày trong công việc, từ phân tích yêu cầu, viết spec đến code, review và test. Hiện tôi đang lead team 5 người và vẫn trực tiếp code.',
  ],
  photoAlt: 'Ảnh chân dung Nguyễn An Ninh',
  problemLabel: 'Bài toán',
  doneLabel: 'Đã làm được',
  workTitle: 'Kinh nghiệm',
  workNote: 'Từ 2020 đến nay tôi làm Developer, Business Analyst và Team Leader. Tên khách hàng không được nêu ở đây vì lý do bảo mật.',
  aiTitle: 'Dự án AI',
  aiProjects: [
    {
      name: 'AI agent cho bệnh án điện tử',
      client: 'Bệnh viện quốc tế',
      years: '2025 đến nay',
      problem: 'Thông tin của một bệnh nhân nằm rải rác trong nhiều tài liệu, do nhiều bác sĩ, điều dưỡng ghi qua nhiều ngày, phần lớn là văn bản tự do. Agent phải hiểu đúng ngữ cảnh y khoa, đưa từng thông tin vào đúng ô của từng loại phiếu và không được tự suy đoán, vì chỉ cần sai thời điểm hoặc sai y lệnh thuốc là có thể ảnh hưởng đến việc điều trị.',
      points: [
        'Phát triển agent đọc tài liệu của bệnh nhân và điền sẵn phiếu. Bác sĩ, điều dưỡng xem lại và xác nhận thì dữ liệu mới được lưu.',
        'Viết 4 skill chuyên biệt: bệnh án ngoại khoa, phiếu theo dõi điều trị, phiếu chăm sóc và rà soát y lệnh thuốc.',
        'Hạn chế AI điền sai: đối chiếu với danh mục của bệnh viện, báo khi thiếu field bắt buộc, còn phần đối chiếu và tính toán về thuốc do hệ thống xử lý.',
        'Cùng team viết hơn 500 test case tự động cho agent.',
      ],
      tech: 'React, Vercel AI SDK, Gemini, Orion Health',
    },
    {
      name: 'Kiểm tra chi phí bảo hiểm y tế',
      client: 'Bệnh viện quốc tế',
      years: '2024 đến nay',
      problem: 'Quy định bảo hiểm y tế thay đổi liên tục theo các nghị định, công văn mới, trong khi hệ thống core của bệnh viện rất khó sửa để theo kịp. Vì vậy cần một hệ thống chạy song song, tích hợp trực tiếp với core để làm việc trên dữ liệu gốc, vừa đáp ứng quy định mới vừa không ảnh hưởng đến hoạt động của bệnh viện.',
      points: [
        'Phát triển web app tích hợp với hệ thống core, đưa dữ liệu bệnh viện và yêu cầu của bảo hiểm y tế về một nơi.',
        'Xây dựng các bước kiểm tra chi phí, chẩn đoán và thuốc trước khi gửi hồ sơ, cập nhật theo quy định mới.',
        'Bổ sung tính năng AI gợi ý thông tin bảo hiểm của thuốc, xem được ngay trên màn hình kiểm tra.',
      ],
      tech: 'React, .NET, SQL Server, LLM API',
    },
    {
      name: 'AI cho quản lý công tác phí',
      client: 'Công ty nước giải khát',
      years: '2026',
      problem: 'Hóa đơn có nhiều định dạng, còn AI không phải lúc nào cũng trả về kết quả giống nhau. Bài toán là đưa AI vào quy trình tài chính sao cho kết quả có cấu trúc để kiểm tra được, API key được bảo vệ và có thể chuyển sang model của khách hàng mà không phải sửa lại từng flow.',
      points: [
        'Build custom connector để các flow Power Automate dùng chung một kết nối tới AI, dễ quản lý và đổi model khi cần.',
        'Test các tính năng đọc hóa đơn từ ảnh, gợi ý loại chi phí và phát hiện hóa đơn trùng.',
      ],
      tech: 'Power Automate, OpenAI API, OCR',
    },
    {
      name: 'Công cụ AI dùng trong team',
      client: 'Tự phát triển',
      years: '2026',
      problem: 'Mỗi cuộc họp có nhiều người nói, xen kẽ tiếng Việt với thuật ngữ tiếng Anh, và nội dung cần được bảo mật. Hệ thống phải tự vào họp, ghi hình, phân biệt người nói và xử lý trên server nội bộ. Bên cạnh đó, mỗi người trong team dùng AI một kiểu nên chất lượng chưa đồng đều.',
      points: [
        'Bot tham gia họp online và ghi hình, sau đó ghi lại lời thoại của từng người và soạn biên bản họp.',
        'Skills Hub để cả team chia sẻ và cập nhật AI skill ở một chỗ.',
      ],
      tech: 'Whisper, Docker, Playwright, Claude Code',
    },
  ],
  webTitle: 'Dự án web',
  webProjects: [
    {
      name: 'Hệ thống đánh giá nhà cung cấp',
      client: 'Công ty nước giải khát',
      years: '2026 đến nay',
      problem: 'Một đợt đánh giá kéo dài qua nhiều vòng giữa nhà cung cấp và người đánh giá, với nhiều loại checklist, cách chấm điểm và quyền truy cập khác nhau. Nhiều người cùng chỉnh sửa một lúc, còn dữ liệu lưu trên SharePoint vốn có giới hạn về truy vấn và tốc độ, nên hệ thống dễ bị chậm, dữ liệu dễ bị trùng hoặc ghi đè lên nhau.',
      points: [
        'Phát triển web app, API kết nối SharePoint và phụ trách deploy. Hệ thống tự chấm điểm và nhắc khi sắp đến hạn.',
        'Nhiều người có thể cùng làm trên một đợt đánh giá, thay đổi được cập nhật ngay cho những người còn lại.',
        'Khi mạng chậm, hệ thống kiểm tra xem dữ liệu đã được lưu chưa rồi mới gửi lại, tránh bị trùng.',
      ],
      tech: 'React, TypeScript, .NET, SharePoint',
    },
    {
      name: 'Hệ thống báo cáo an toàn lao động',
      client: 'Các công ty sản xuất',
      years: '2024 đến nay',
      problem: 'Nhiều công ty dùng chung một source code, nhưng mỗi nơi có quy trình, dữ liệu, thương hiệu và server riêng. Hệ thống phải cập nhật tính năng mới cho tất cả mà không làm hỏng phần cấu hình riêng, đồng thời dùng tốt trên điện thoại ngay tại nhà máy.',
      points: [
        'Phát triển web app, API và database để quản lý báo cáo, kiểm tra hiện trường và việc khắc phục. Mỗi công ty có cấu hình riêng.',
        'Phát triển dưới dạng PWA, cài được trên điện thoại như một app, có push notification và tự cập nhật phiên bản mới.',
      ],
      tech: 'React, .NET, SQL Server',
    },
    {
      name: 'Quản lý nhà thầu và giấy phép làm việc',
      client: 'Công ty nước giải khát',
      years: '2023 đến 2026',
      problem: 'Trước khi một nhà thầu được vào làm, hệ thống phải kiểm tra cùng lúc hồ sơ sức khỏe, đào tạo, thiết bị và phân tích rủi ro. Có 9 loại công việc, mỗi loại có điều kiện và luồng duyệt riêng, áp dụng cho nhiều nhà máy và hàng trăm công ty nhà thầu. Chỉ cần sót một bước là có thể ảnh hưởng đến an toàn của người lao động.',
      points: [
        'Lead team, viết tài liệu yêu cầu và trực tiếp phát triển web app.',
        'Tích hợp hồ sơ nhân viên nhà thầu với hệ thống nhận diện khuôn mặt để kiểm soát ra vào.',
        'Hệ thống đã xử lý hàng chục nghìn giấy phép của hàng trăm công ty nhà thầu.',
      ],
      tech: 'React, .NET, SharePoint, Power BI',
    },
    {
      name: 'Văn phòng điện tử và ký số',
      client: 'Công ty phân bón',
      years: '2021 đến 2025',
      problem: 'Hệ thống ký số ban đầu chỉ được đầu tư một thiết bị HSM, đủ dùng cho một đơn vị. Sau đó phạm vi mở rộng ra toàn quốc với khoảng 7 đơn vị, mỗi nơi có yêu cầu nghiệp vụ riêng, nhưng tất cả vẫn phải ký qua cùng một HSM mà không bị chậm hay nghẽn.',
      points: [
        'Tổng hợp yêu cầu từ các đơn vị, xử lý phần nghiệp vụ và kiến trúc để dùng chung một hệ thống.',
        'Tối ưu hiệu năng ký số để một HSM phục vụ được các đơn vị trên toàn quốc.',
        'Phát triển và bảo trì API trong 4 năm cho công ty có hơn 1.500 nhân viên.',
      ],
      tech: '.NET, SharePoint, HSM',
    },
  ],
  skillsTitle: 'Kỹ năng',
  skills: [
    ['AI', 'AI agent, tool calling, xây dựng prompt và skill, trích xuất dữ liệu, OCR, chuyển giọng nói thành văn bản'],
    ['Model', 'Gemini, OpenAI, các API tương thích với OpenAI, Whisper'],
    ['Dùng AI để code', 'Claude Code, Cursor, viết spec trước khi code, review và test cùng AI'],
    ['Frontend', 'React, TypeScript, TanStack Query, Ant Design, Tailwind CSS, React Native'],
    ['Backend', 'ASP.NET Core, REST API, Entity Framework Core, SQL Server, Hangfire'],
    ['Microsoft 365', 'Power Apps, Power Automate, Power BI, SharePoint Online, Entra ID'],
  ],
  contactTitle: 'Liên hệ',
  contactText: 'Bạn có dự án cần trao đổi thì gửi email cho tôi nhé.',
  sourceLabel: 'Source code của trang trên GitHub',
  education: 'Tốt nghiệp ngành Công nghệ thông tin, Đại học Sài Gòn. Có thể làm việc bằng tiếng Việt và tiếng Anh.',
}

const en: Content = {
  skip: 'Skip to main content',
  switchLabel: 'Tiếng Việt',
  headline: 'I build AI agents and web applications for real work',
  name: 'Nguyen An Ninh',
  jobTitle: 'AI and full-\u2060stack developer',
  navLabel: 'Sections on this page',
  aboutTitle: 'About',
  about: [
    'I build web applications and AI agents for businesses. I have six years of experience with React, TypeScript and .NET, and I now focus on bringing AI into software people already use every day.',
    'I also use AI throughout development, from requirements and specifications to coding, review and testing. I currently lead a team of five and still write code myself.',
  ],
  photoAlt: 'Portrait of Nguyen An Ninh',
  problemLabel: 'Problem',
  doneLabel: 'What I did',
  workTitle: 'Experience',
  workNote: 'Software Developer, Business Analyst and Team Leader, 2020 to present. Client names are left out for confidentiality.',
  aiTitle: 'AI projects',
  aiProjects: [
    {
      name: 'AI agent for electronic medical records',
      client: 'International hospital',
      years: '2025 to present',
      problem: 'Information about one patient is spread over many documents and days, written by different doctors and nurses, mostly as free text. The agent has to understand the clinical context, put each detail in the right field of each form type and never guess, because one wrong time or medication order can affect treatment.',
      points: [
        'Developed an agent that reads patient documents and fills in forms. Data is saved only after doctors or nurses review and confirm it.',
        'Wrote 4 specialised skills: surgical records, treatment monitoring forms, nursing care forms and medication order review.',
        'Reduced the risk of wrong entries: values are matched against hospital lists, missing required fields are reported, and medication calculations are done in code.',
        'Wrote more than 500 automated test cases for the agent with the team.',
      ],
      tech: 'React, Vercel AI SDK, Gemini, Orion Health',
    },
    {
      name: 'AI support for insurance charge review',
      client: 'International hospital',
      years: '2024 to present',
      problem: 'Social insurance rules keep changing with new decrees and official letters, while the hospital core system is very hard to modify. This called for a system that runs alongside the core and integrates with it directly, working on the original data to meet new rules without disrupting the hospital.',
      points: [
        'Developed a web application integrated with the core system, bringing hospital data and insurance requirements together.',
        'Built checks on charges, diagnoses and medication before submission, updated as the rules change.',
        'Added AI suggestions on medicine coverage inside the review screen.',
      ],
      tech: 'React, .NET, SQL Server, LLM API',
    },
    {
      name: 'AI for travel and expense management',
      client: 'Beverage manufacturer',
      years: '2026',
      problem: 'Invoices come in many formats, and AI does not always return the same result. The challenge was to bring AI into a finance process with structured results that can be checked, protected API keys, and the option to move to the client\u2019s own model without editing every workflow.',
      points: [
        'Built a connector that gives Power Automate flows one controlled route to AI models.',
        'Tested invoice reading from images, expense type suggestions and duplicate invoice checks.',
        'Results follow a fixed structure so the system can check them.',
      ],
      tech: 'Power Automate, OpenAI API, OCR',
    },
    {
      name: 'AI tools for internal work',
      client: 'Own initiative',
      years: '2026',
      problem: 'Meetings have many speakers, mix Vietnamese with English technical terms, and need to stay confidential. The system has to join by itself, record, tell speakers apart and process everything on an internal server. Team members also used AI in different ways, so quality varied.',
      points: [
        'A bot that joins and records online meetings, turns speech into text, separates speakers and prepares minutes.',
        'A shared skill library so the team applies AI in a consistent way.',
      ],
      tech: 'Whisper, Docker, Playwright, Claude Code',
    },
  ],
  webTitle: 'Web applications',
  webProjects: [
    {
      name: 'Supplier audit portal',
      client: 'Beverage manufacturer',
      years: '2026 to present',
      problem: 'One audit runs over several rounds between suppliers and auditors, with different checklists, scoring methods and access rights. Several people edit at the same time, and the data sits in SharePoint, which limits queries and speed, so slow screens, duplicates and overwritten work are real risks.',
      points: [
        'Developed the web application and SharePoint integration API, and managed deployment. The system scores audits and sends deadline reminders.',
        'Several people can work on the same audit and see each other\u2019s changes right away.',
        'On slow connections, the system checks whether data was already saved before sending it again, which prevents duplicates.',
      ],
      tech: 'React, TypeScript, .NET, SharePoint',
    },
    {
      name: 'Safety reporting platform',
      client: 'Industrial clients',
      years: '2024 to present',
      problem: 'Many companies share one codebase, but each has its own process, data, branding and server. New features have to reach all of them without breaking individual settings, and the application has to work well on phones inside the factory.',
      points: [
        'Developed the web application, API and database for reports, inspections and corrective actions, configured for each company.',
        'Built it as a PWA that installs like a phone app, with push notifications and automatic updates.',
      ],
      tech: 'React, .NET, SQL Server',
    },
    {
      name: 'Contractor and work permit management',
      client: 'Beverage manufacturer',
      years: '2023 to 2026',
      problem: 'Before a contractor can start, the system has to check health files, training, equipment and risk analysis together. There are nine work types, each with its own conditions and approval flow, across several plants and hundreds of contractor companies. One missed step can affect worker safety.',
      points: [
        'Developed the web application, wrote the requirements specification and led the team.',
        'Connected contractor staff records to a facial recognition system for site access control.',
        'The system has processed tens of thousands of permits for hundreds of contractor companies.',
      ],
      tech: 'React, .NET, SharePoint, Power BI',
    },
    {
      name: 'E-office and digital signing',
      client: 'Fertiliser producer',
      years: '2021 to 2025',
      problem: 'The project started with a single HSM (the hardware device that holds signing keys), sized for one business unit. The scope then grew to about seven units nationwide, each with its own requirements, and all of them still had to sign through the same HSM without delays.',
      points: [
        'Gathered requirements from the units and worked on the business logic and architecture for one shared system.',
        'Optimised signing performance so that one HSM could serve units nationwide.',
        'Developed and maintained the API for four years, for a corporation with more than 1,500 employees.',
      ],
      tech: '.NET, SharePoint, HSM',
    },
  ],
  skillsTitle: 'Skills',
  skills: [
    ['AI', 'Tool-calling agents, prompt and skill design, data extraction, OCR, speech recognition'],
    ['Models', 'Gemini, OpenAI and OpenAI-compatible APIs, Whisper'],
    ['Working with AI', 'Claude Code, Cursor, specification before code, AI-assisted review and testing'],
    ['Front end', 'React, TypeScript, TanStack Query, Ant Design, Tailwind CSS, React Native'],
    ['Back end', 'ASP.NET Core, REST API, Entity Framework Core, SQL Server, Hangfire'],
    ['Microsoft 365', 'Power Apps, Power Automate, Power BI, SharePoint Online, Entra ID'],
  ],
  contactTitle: 'Contact',
  contactText: 'Send a short description of the work and I will reply by email.',
  sourceLabel: 'Source code of this site on GitHub',
  education: 'Bachelor of Engineering in Information Technology, Saigon University. Works in Vietnamese and English.',
}

export const content: Record<Lang, Content> = { vi, en }

export const links = {
  email: 'ninhnguyen375@gmail.com',
  source: 'https://github.com/ninhnguyen375/portfolio',
  // Add the LinkedIn profile URL here to show it in the contact section.
  linkedin: '',
}
