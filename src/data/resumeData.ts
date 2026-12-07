import { Language, ResumeContent } from '../types/resume';

export const RESUME_DATA: Record<Language, ResumeContent> = {
  en: {
    name: 'NGUYỄN LÊ QUANG',
    roleTitle: 'Full Stack Developer',
    profileImage: `${import.meta.env.BASE_URL}profile.png`,
    contact: {
      email: 'lequang.dev@gmail.com',
      phone: '0367634325',
      location: 'District 10, HCMC',
    },
    summary:
      'Accomplished Full Stack Developer with 8+ years of experience designing and developing enterprise, banking, and web applications. Strong background in mathematics, algorithms, and data-processing logic, delivering reliable end-to-end solutions with React, Next.js, Node.js, .NET, Oracle, and PostgreSQL.',
    skills: [
      {
        category: 'Frontend',
        tone: 'teal',
        items: ['ReactJS', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'PWA'],
      },
      {
        category: 'Backend',
        tone: 'sky',
        items: ['Node.js (ExpressJS)', 'C# / .NET / ASP.NET MVC', 'RESTful APIs'],
      },
      {
        category: 'Databases',
        tone: 'cyan',
        items: ['Oracle', 'PostgreSQL', 'MS SQL Server', 'MySQL', 'MongoDB'],
      },
      {
        category: 'DevOps & Cloud (Azure)',
        tone: 'lime',
        items: [
          'Microsoft Azure DevOps',
          'Azure Pipelines (CI/CD)',
          'Azure Repos & Boards',
          'Azure App Service',
          'Docker',
          'Git / SVN',
          'Vercel',
          'Puppeteer',
        ],
      },
      {
        category: 'AI & Productivity',
        tone: 'amber',
        items: ['Gemini', 'Claude', 'ChatGPT', 'AI-Assisted Coding & Debugging', 'Prompt Engineering'],
      },
      {
        category: 'Languages & Core',
        tone: 'slate',
        items: ['English (TOEIC 525)', 'Teamwork', 'Cross-functional Collaboration'],
      },
    ],
    experiences: [
      {
        id: 'vib',
        company: 'Vietnam International Commercial Joint Stock Bank (VIB)',
        role: 'Full Stack Developer',
        period: '11/2023 - Present',
        isCurrent: true,
        highlights: [
          'Develop and maintain internal Intranet full-stack applications using React, Next.js, Node.js, and Oracle Database.',
          "Build and enhance VIB's Customer Care web portal utilizing ReactJS, Node.js, and PostgreSQL.",
          'Develop core features and backend services for the VIB MAX application using .NET and SQL.',
        ],
        techStack: ['React', 'Next.js', 'Node.js', '.NET', 'Oracle', 'PostgreSQL', 'SQL'],
      },
      {
        id: 'alab',
        company: 'AMERICAN LEARNING LAB JOINT STOCK COMPANY - ALAB',
        role: 'Software Developer',
        period: '01/2023 - 11/2023',
        highlights: [
          'Coordinate the design and implementation of various applications, collaborating with project managers, client representatives, and development teams.',
          'Create and maintain RESTful APIs using .NET and MySQL.',
          'Build an automated data scraping tool using Puppeteer and Node.js.',
          'Build and develop Progressive Web Apps (PWA) and websites using Next.js, ReactJS, and ExpressJS deployed on Vercel.',
        ],
        techStack: ['Next.js', 'ReactJS', 'Node.js', 'ExpressJS', '.NET', 'MySQL', 'Puppeteer'],
      },
      {
        id: 'vus',
        company: 'Vietnam USA Society English Centers - VUS',
        role: 'Software Developer',
        period: '09/2019 - 04/2022',
        highlights: [
          'Develop, upgrade, and maintain advanced financial industry software with C#, .NET, and MS SQL.',
          'Coordinate the design and implementation of internal applications in collaboration with project managers, client representatives, and development teams.',
          'Create and optimize backend APIs using .NET and MS SQL.',
        ],
        techStack: ['C#', '.NET', 'MS SQL'],
      },
      {
        id: 'widercloud',
        company: 'WEBSITE WIDERCLOUD CINNOLAB',
        role: 'Software Developer',
        period: '03/2019 - 05/2019',
        highlights: [
          'Create responsive frontend websites with ReactJS, HTML5, and CSS3.',
        ],
        techStack: ['ReactJS', 'HTML5', 'CSS3'],
      },
      {
        id: 'fujinet',
        company: 'ERP CENTER - FUJINET SYSTEMS JSC',
        role: 'Software Developer',
        period: '03/2018 - 03/2019',
        highlights: [
          'Build and develop Enterprise Resource Planning (ERP) software modules with VB, .NET, and Oracle.',
        ],
        techStack: ['VB', '.NET', 'Oracle'],
      },
    ],
    education: [
      {
        institution: 'University of Information Technology - VNUHCM',
        degree: 'Software Engineering',
        period: '09/2014 - 05/2019',
      },
    ],
    certifications: [
      {
        yearOrBadge: '2014',
        title: 'Consolation Prize — Windows App Studio by Microsoft',
      },
      {
        yearOrBadge: '2017',
        title: 'English Scholarship & Bach Khoa English Certificate',
      },
      {
        yearOrBadge: 'TOEIC',
        title: 'Test of English for International Communication (TOEIC)',
        detail: 'Total score: 525',
      },
    ],
    ui: {
      previewA4: 'View as A4',
      closePreview: 'Close',
      printNow: 'Save / Print A4 PDF',
      a4PreviewHint: 'Minimalist A4 layout optimized for 1-page PDF export.',
      sections: {
        summary: 'Summary',
        experience: 'Work Experience',
        skills: 'Technical Skills',
        education: 'Education',
        certifications: 'Certifications & Awards',
      },
      currentBadge: 'Current',
      yearsExpBadge: '8+ Years Exp',
      experienceDuration: {
        year: 'year',
        years: 'years',
        month: 'month',
        months: 'months',
      },
    },
  },
  vi: {
    name: 'NGUYỄN LÊ QUANG',
    roleTitle: 'Full Stack Developer',
    profileImage: `${import.meta.env.BASE_URL}profile.png`,
    contact: {
      email: 'lequang.dev@gmail.com',
      phone: '0367634325',
      location: 'Quận 10, TP. Hồ Chí Minh',
    },
    summary:
      'Lập trình viên Full Stack với hơn 8 năm kinh nghiệm thiết kế và phát triển các hệ thống doanh nghiệp, ngân hàng và ứng dụng web quy mô lớn. Nền tảng vững chắc về thuật toán và tư duy xử lý dữ liệu, làm chủ quy trình phát triển trọn vẹn từ Frontend đến Backend với React, Next.js, Node.js, .NET, Oracle và PostgreSQL.',
    skills: [
      {
        category: 'Frontend',
        tone: 'teal',
        items: ['ReactJS', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'PWA'],
      },
      {
        category: 'Backend',
        tone: 'sky',
        items: ['Node.js (ExpressJS)', 'C# / .NET / ASP.NET MVC', 'RESTful APIs'],
      },
      {
        category: 'Cơ sở dữ liệu',
        tone: 'cyan',
        items: ['Oracle', 'PostgreSQL', 'MS SQL Server', 'MySQL', 'MongoDB'],
      },
      {
        category: 'DevOps & Cloud (Azure)',
        tone: 'lime',
        items: [
          'Microsoft Azure DevOps',
          'Azure Pipelines (CI/CD)',
          'Azure Repos & Boards',
          'Azure App Service',
          'Docker',
          'Git / SVN',
          'Vercel',
          'Puppeteer',
        ],
      },
      {
        category: 'AI & Hỗ trợ công việc',
        tone: 'amber',
        items: ['Gemini', 'Claude', 'ChatGPT', 'Lập trình & Debug cùng AI', 'Prompt Engineering'],
      },
      {
        category: 'Ngoại ngữ & Kỹ năng mềm',
        tone: 'slate',
        items: ['Tiếng Anh (TOEIC 525)', 'Làm việc nhóm', 'Phối hợp liên phòng ban'],
      },
    ],
    experiences: [
      {
        id: 'vib',
        company: 'Ngân hàng TMCP Quốc Tế Việt Nam (VIB)',
        role: 'Full Stack Developer',
        period: '11/2023 - Hiện tại',
        isCurrent: true,
        highlights: [
          'Phát triển và vận hành các ứng dụng nội bộ Intranet full-stack sử dụng React, Next.js, Node.js và cơ sở dữ liệu Oracle.',
          'Xây dựng và nâng cấp website chăm sóc khách hàng của ngân hàng VIB trên nền tảng ReactJS, Node.js và PostgreSQL.',
          'Phát triển các tính năng và dịch vụ lõi cho ứng dụng MAX của VIB sử dụng .NET và SQL.',
        ],
        techStack: ['React', 'Next.js', 'Node.js', '.NET', 'Oracle', 'PostgreSQL', 'SQL'],
      },
      {
        id: 'alab',
        company: 'CÔNG TY CỔ PHẦN AMERICAN LEARNING LAB - ALAB',
        role: 'Software Developer',
        period: '01/2023 - 11/2023',
        highlights: [
          'Phối hợp thiết kế và triển khai đa dạng ứng dụng, làm việc trực tiếp với quản lý dự án, đại diện khách hàng và đội ngũ phát triển.',
          'Thiết kế và xây dựng hệ thống RESTful API bằng .NET và MySQL.',
          'Phát triển công cụ thu thập dữ liệu tự động (data scraping) bằng Puppeteer và Node.js.',
          'Xây dựng và phát triển website tích hợp PWA sử dụng Next.js, ReactJS và ExpressJS triển khai trên Vercel.',
        ],
        techStack: ['Next.js', 'ReactJS', 'Node.js', 'ExpressJS', '.NET', 'MySQL', 'Puppeteer'],
      },
      {
        id: 'vus',
        company: 'Hệ thống Anh Văn Hội Việt Mỹ - VUS',
        role: 'Software Developer',
        period: '09/2019 - 04/2022',
        highlights: [
          'Phát triển, nâng cấp và bảo trì phần mềm tài chính chuyên sâu với C#, .NET và MS SQL.',
          'Phối hợp thiết kế và triển khai các ứng dụng nội bộ cùng quản lý dự án, đại diện khách hàng và đội ngũ kỹ thuật.',
          'Xây dựng và tối ưu hệ thống API sử dụng .NET và MS SQL.',
        ],
        techStack: ['C#', '.NET', 'MS SQL'],
      },
      {
        id: 'widercloud',
        company: 'WEBSITE WIDERCLOUD CINNOLAB',
        role: 'Software Developer',
        period: '03/2019 - 05/2019',
        highlights: [
          'Xây dựng giao diện frontend website chuẩn responsive bằng ReactJS, HTML5 và CSS3.',
        ],
        techStack: ['ReactJS', 'HTML5', 'CSS3'],
      },
      {
        id: 'fujinet',
        company: 'TRUNG TÂM ERP - CÔNG TY CỔ PHẦN FUJINET SYSTEMS',
        role: 'Software Developer',
        period: '03/2018 - 03/2019',
        highlights: [
          'Xây dựng và phát triển các phân hệ phần mềm hoạch định nguồn lực doanh nghiệp (ERP) bằng VB, .NET và Oracle.',
        ],
        techStack: ['VB', '.NET', 'Oracle'],
      },
    ],
    education: [
      {
        institution: 'Trường Đại học Công nghệ Thông tin - ĐHQG TP.HCM (UIT)',
        degree: 'Kỹ thuật Phần mềm (Software Engineering)',
        period: '09/2014 - 05/2019',
      },
    ],
    certifications: [
      {
        yearOrBadge: '2014',
        title: 'Giải Khuyến Khích — Windows App Studio do Microsoft tổ chức',
      },
      {
        yearOrBadge: '2017',
        title: 'Học bổng Tiếng Anh & Chứng chỉ Tiếng Anh Bách Khoa',
      },
      {
        yearOrBadge: 'TOEIC',
        title: 'Chứng chỉ Tiếng Anh Quốc tế TOEIC',
        detail: 'Tổng điểm: 525',
      },
    ],
    ui: {
      previewA4: 'Xem ở dạng A4',
      closePreview: 'Đóng',
      printNow: 'Lưu / In PDF A4',
      a4PreviewHint: 'Bố cục A4 tối giản được tối ưu để xuất file PDF sắc nét.',
      sections: {
        summary: 'Giới thiệu bản thân',
        experience: 'Kinh nghiệm làm việc',
        skills: 'Kỹ năng chuyên môn',
        education: 'Học vấn',
        certifications: 'Chứng chỉ & Giải thưởng',
      },
      currentBadge: 'Hiện tại',
      yearsExpBadge: '8+ Năm kinh nghiệm',
      experienceDuration: {
        year: 'năm',
        years: 'năm',
        month: 'tháng',
        months: 'tháng',
      },
    },
  },
};
