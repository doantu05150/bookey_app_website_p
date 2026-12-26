// Terms of service and privacy policy, in Vietnamese and English. They
// describe what the apps actually do: keep them in step when that changes
// (new data, a new provider such as an SMS or email service, a new server).

export interface LegalSection {
  heading: string
  paragraphs?: string[]
  items?: string[]
}

export interface LegalDocument {
  title: string
  updated: string
  intro: string[]
  sections: LegalSection[]
}

type Locale = 'vi' | 'en'

// {email} is replaced with the contact address from runtime config.
const privacy: Record<Locale, LegalDocument> = {
  vi: {
    title: 'Chính sách bảo mật',
    updated: 'Cập nhật ngày 26/12/2026',
    intro: [
      'HENLICH online là phần mềm giúp cửa hàng (spa, salon, tiệm cắt tóc, tiệm nail, phòng khám…) nhận và quản lý lịch hẹn. Chính sách này cho biết HENLICH online thu thập dữ liệu cá nhân nào, dùng vào việc gì, chia sẻ với ai và bạn có những quyền gì.',
      'Khi bạn đặt lịch ở một cửa hàng, cửa hàng đó là bên quyết định việc dùng thông tin lịch hẹn của bạn; HENLICH online xử lý thông tin này thay cho cửa hàng. Cửa hàng cũng quyết định việc dùng thông tin làm việc của nhân viên mình. Với tài khoản đăng nhập của chủ cửa hàng và nhân viên, HENLICH online là bên quyết định.',
    ],
    sections: [
      {
        heading: '1. Dữ liệu chúng tôi thu thập',
        items: [
          'Khách đặt lịch: họ tên, số điện thoại, email (nếu bạn nhập), ghi chú, dịch vụ và giờ hẹn, cùng lịch sử thay đổi của lịch hẹn (đặt, đổi giờ, huỷ).',
          'Chủ cửa hàng: tên đăng nhập, email, số điện thoại, mật khẩu (chỉ lưu dạng đã mã hoá một chiều), ngôn ngữ nhận email, thông tin cửa hàng như tên, địa chỉ, liên hệ, giờ mở cửa, dịch vụ và giá.',
          'Nhân viên của cửa hàng: tên hiển thị và email do cửa hàng nhập để gửi lời mời, dịch vụ làm được, ca làm, ngày nghỉ, lý do nghỉ (nếu cửa hàng ghi) và lịch hẹn đã nhận. Khi nhận lời mời, nhân viên tạo tài khoản với tên đăng nhập và mật khẩu (chỉ lưu dạng đã mã hoá một chiều), hoặc dùng tài khoản đã có.',
          'Email đã gửi: loại email, địa chỉ nhận, giờ gửi và đã gửi được hay chưa. Nội dung email không được lưu lại.',
          'Dữ liệu kỹ thuật: địa chỉ IP dùng để giới hạn số lần gửi yêu cầu, chỉ giữ trong bộ nhớ vài phút; thông tin lỗi (trang bị lỗi, loại trình duyệt) khi ứng dụng gặp sự cố.',
          'Trên thiết bị của bạn: trình duyệt nhớ họ tên, số điện thoại và email để lần sau đặt nhanh hơn, nhớ số điện thoại của lịch vừa đặt trong tab đang mở, và một cookie ghi ngôn ngữ bạn chọn. Trang quản lý của cửa hàng dùng thêm cookie để giữ đăng nhập. Bạn có thể xoá chúng bằng cách xoá dữ liệu trang web trong trình duyệt.',
        ],
        paragraphs: [
          'HENLICH online không dùng cookie quảng cáo hay công cụ theo dõi của bên thứ ba và không bán dữ liệu cá nhân.',
        ],
      },
      {
        heading: '2. Chúng tôi dùng dữ liệu để làm gì',
        items: [
          'Tạo, hiển thị, đổi giờ và huỷ lịch hẹn; để cửa hàng biết ai sẽ đến và liên hệ khi cần.',
          'Cho bạn tra cứu lịch hẹn bằng mã lịch hẹn và số điện thoại.',
          'Gửi email về lịch hẹn, nếu bạn nhập email: xác nhận khi đặt, nhắc trước giờ hẹn 24 giờ và 2 giờ, báo khi lịch đổi giờ, bị huỷ, hoặc khi người bạn đã chọn được đổi sang người khác. Chủ cửa hàng nhận email khi có lịch mới, khi khách huỷ hoặc đổi giờ; nhân viên nhận email về lịch của mình.',
          'Gửi email về tài khoản: lời mời làm nhân viên của một cửa hàng, xác nhận email khi đăng ký hoặc đổi email, link đặt lại mật khẩu, và báo khi mật khẩu được đổi.',
          'Chống lạm dụng: giới hạn số lịch sắp tới của mỗi số điện thoại ở một cửa hàng, số yêu cầu gửi từ một địa chỉ IP, và số email gửi tới một địa chỉ.',
          'Vận hành, sửa lỗi, bảo mật hệ thống và hỗ trợ khi bạn liên hệ.',
        ],
        paragraphs: [
          'Chúng tôi xử lý dữ liệu khi bạn đặt lịch hoặc đăng ký tài khoản, để thực hiện đúng việc bạn yêu cầu. Email chỉ là thông báo về lịch hẹn và tài khoản, không có quảng cáo. HENLICH online chưa gửi SMS hay tin nhắn Zalo; khi có, chính sách sẽ được cập nhật trước.',
        ],
      },
      {
        heading: '3. Ai thấy dữ liệu của bạn',
        items: [
          'Cửa hàng bạn đặt lịch: thấy họ tên, số điện thoại, email, ghi chú và lịch hẹn của bạn tại cửa hàng đó. Chủ cửa hàng và quản lý thấy mọi lịch; nhân viên chỉ thấy lịch của khách do mình phục vụ. Cửa hàng khác không thấy.',
          'Người xem trang đặt lịch: thấy tên hiển thị của nhân viên đang nhận khách, dịch vụ và giờ trống của họ. Email, ngày nghỉ và lý do nghỉ của nhân viên không hiện ở đó.',
          'Nhà cung cấp máy chủ: dữ liệu được lưu trên máy chủ thuê đặt tại Singapore, tức là được chuyển ra ngoài Việt Nam để lưu trữ.',
          'Nhà cung cấp dịch vụ gửi email: nhận địa chỉ email và nội dung email để chuyển tới hộp thư của người nhận.',
          'Sentry (dịch vụ theo dõi lỗi): nhận thông tin kỹ thuật khi ứng dụng gặp lỗi. Việc gửi nội dung biểu mẫu, cookie và thông tin người dùng sang Sentry đã được tắt.',
          'Cơ quan nhà nước có thẩm quyền, khi pháp luật yêu cầu.',
        ],
      },
      {
        heading: '4. Lưu trữ bao lâu',
        paragraphs: [
          'Lịch hẹn và thông tin khách được giữ trong thời gian cửa hàng còn dùng HENLICH online, để cửa hàng tra lại lịch sử. Khi chủ cửa hàng yêu cầu xoá cửa hàng, dữ liệu của cửa hàng được xoá khỏi hệ thống. Bản sao lưu được giữ tối đa 14 ngày rồi tự xoá. Nhân viên nghỉ việc mất quyền truy cập ngay; tên của họ được giữ lại cùng các lịch đã làm. Link trong email xác nhận, đặt lại mật khẩu và mời nhân viên hết hạn sau 24 giờ, 1 giờ và 7 ngày, và chỉ dùng được một lần.',
        ],
      },
      {
        heading: '5. Bảo vệ dữ liệu',
        paragraphs: [
          'Mọi kết nối đều dùng HTTPS. Mật khẩu được mã hoá một chiều. Cơ sở dữ liệu không mở ra Internet, chỉ ứng dụng của HENLICH online truy cập được. Số điện thoại dùng để tra cứu lịch hẹn không xuất hiện trên đường link.',
        ],
      },
      {
        heading: '6. Quyền của bạn',
        paragraphs: [
          'Bạn có quyền được biết, xem, sửa, yêu cầu xoá dữ liệu của mình, rút lại sự đồng ý, phản đối hoặc hạn chế việc xử lý, và khiếu nại theo quy định của pháp luật Việt Nam về bảo vệ dữ liệu cá nhân.',
          'Với lịch hẹn ở một cửa hàng, bạn có thể liên hệ thẳng cửa hàng đó, hoặc gửi yêu cầu cho HENLICH online qua {email}. Chúng tôi trả lời trong vòng 72 giờ làm việc và có thể hỏi thêm thông tin để xác nhận bạn là chủ của dữ liệu.',
        ],
      },
      {
        heading: '7. Thay đổi chính sách',
        paragraphs: [
          'Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo. Thay đổi quan trọng sẽ được báo cho chủ cửa hàng trước khi áp dụng.',
        ],
      },
      {
        heading: '8. Liên hệ',
        paragraphs: ['Mọi câu hỏi về dữ liệu cá nhân: {email}.'],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    updated: 'Last updated 26 December 2026',
    intro: [
      'HENLICH online is software that lets businesses such as spas, salons, barbershops, nail studios and clinics take and manage bookings. This policy explains what personal data HENLICH online collects, what it is used for, who it is shared with and what your rights are.',
      "When you book with a store, that store decides how your booking details are used, and HENLICH online processes them on its behalf. The store also decides how its staff's work details are used. For the accounts of store owners and staff, HENLICH online decides.",
    ],
    sections: [
      {
        heading: '1. Data we collect',
        items: [
          'Customers who book: name, phone number, email (if you enter one), note, service and time, and the history of the booking (made, rescheduled, cancelled).',
          'Store owners: username, email, phone number, password (stored only as a one-way hash), the language of their emails, and store details such as name, address, contacts, opening hours, services and prices.',
          'Store staff: the display name and email the store enters to invite them, the services they do, shifts, days off, the reason for a day off (if the store writes one) and the bookings they were given. On accepting the invitation they create an account with a username and password (stored only as a one-way hash), or use one they already have.',
          'Emails sent: the kind of email, the address, when it was sent and whether it went through. The text of emails is not kept.',
          'Technical data: your IP address, used to limit how many requests can be sent and kept in memory for a few minutes only; error details (the page and browser type) when the app fails.',
          "On your device: the browser remembers your name, phone number and email to make the next booking faster, keeps the phone number of the booking you just made in the open tab, and stores a cookie with your language. The store admin also uses a cookie to keep you signed in. Clearing the site's data in your browser removes them.",
        ],
        paragraphs: [
          'HENLICH online uses no advertising cookies or third-party tracking, and does not sell personal data.',
        ],
      },
      {
        heading: '2. How we use it',
        items: [
          'To make, show, reschedule and cancel bookings, and let the store know who is coming and contact you when needed.',
          'To let you look up a booking with its code and your phone number.',
          'To email you about your booking, if you enter an email: a confirmation, reminders 24 hours and 2 hours before, and notice of a new time, a cancellation, or someone else taking over from the staff member you chose. Store owners are emailed about new bookings and about customers who cancel or reschedule; staff are emailed about their own bookings.',
          'To email you about your account: an invitation to join a store as staff, confirming your email when you sign up or change it, password reset links, and notice when your password changes.',
          'To prevent abuse: limits on upcoming bookings per phone number at a store, on requests per IP address, and on emails sent to one address.',
          'To run, fix and secure the service, and to help when you contact us.',
        ],
        paragraphs: [
          'We process your data because you asked us to make a booking or create an account. Emails are only about your bookings and your account, never advertising. HENLICH online does not send SMS or Zalo messages yet; this policy will be updated before it does.',
        ],
      },
      {
        heading: '3. Who sees your data',
        items: [
          'The store you book with sees your name, phone number, email, note and bookings at that store. The owner and managers see every booking; staff see only those of the customers they serve. Other stores do not.',
          'Visitors to a booking page see the display names of staff who take bookings, their services and free times. Their email, days off and the reasons for them are not shown there.',
          'Our server provider: data is stored on a rented server in Singapore, so it is transferred outside Vietnam for storage.',
          'Our email delivery provider receives the email address and the email to deliver it.',
          'Sentry, an error-tracking service, receives technical details when the app fails. Sending form contents, cookies and user details to Sentry is turned off.',
          'Public authorities, when the law requires it.',
        ],
      },
      {
        heading: '4. How long we keep it',
        paragraphs: [
          'Bookings and customer details are kept while the store uses HENLICH online, so the store can look back at its history. When a store owner asks for the store to be deleted, its data is removed. Backups are kept for at most 14 days, then deleted. Staff who leave lose access at once; their name is kept with the bookings they did. Links in confirmation, password reset and staff invitation emails expire after 24 hours, 1 hour and 7 days, and work once.',
        ],
      },
      {
        heading: '5. Security',
        paragraphs: [
          "Every connection uses HTTPS. Passwords are hashed. The database is not reachable from the Internet, only by HENLICH online's own apps. The phone number used to look up a booking never appears in a link.",
        ],
      },
      {
        heading: '6. Your rights',
        paragraphs: [
          'You can ask to be informed about, see, correct and delete your data, withdraw consent, object to or restrict processing, and complain, as Vietnamese personal data protection law provides.',
          'For a booking at a store, contact the store directly or write to HENLICH online at {email}. We reply within 72 working hours and may ask for details to confirm the data is yours.',
        ],
      },
      {
        heading: '7. Changes',
        paragraphs: [
          'When this policy changes, the date at the top changes too. Store owners are told about important changes before they apply.',
        ],
      },
      {
        heading: '8. Contact',
        paragraphs: ['Questions about personal data: {email}.'],
      },
    ],
  },
}

const terms: Record<Locale, LegalDocument> = {
  vi: {
    title: 'Điều khoản sử dụng',
    updated: 'Cập nhật ngày 26/12/2026',
    intro: [
      'Các điều khoản này áp dụng khi bạn dùng HENLICH online: chủ cửa hàng và nhân viên dùng trang quản lý, khách dùng trang đặt lịch của cửa hàng. Dùng HENLICH online nghĩa là bạn đồng ý với các điều khoản này và với Chính sách bảo mật.',
    ],
    sections: [
      {
        heading: '1. Dịch vụ',
        paragraphs: [
          'HENLICH online cho cửa hàng một trang đặt lịch riêng và công cụ quản lý lịch hẹn, dịch vụ, giờ mở cửa, nhân viên. HENLICH online đang trong giai đoạn thử nghiệm (beta): dịch vụ hiện miễn phí, tính năng có thể thay đổi và có thể có lúc gián đoạn. Chúng tôi sao lưu dữ liệu hằng ngày nhưng không cam kết dịch vụ luôn hoạt động liên tục.',
        ],
      },
      {
        heading: '2. Tài khoản chủ cửa hàng',
        items: [
          'Bạn cung cấp thông tin đúng, giữ bí mật mật khẩu và chịu trách nhiệm về mọi hoạt động trong tài khoản của mình.',
          'Bạn chịu trách nhiệm về dịch vụ, giá, giờ mở cửa đăng trên trang đặt lịch và về việc phục vụ khách đã đặt.',
          'Bạn chỉ dùng thông tin của khách để phục vụ lịch hẹn và liên hệ về lịch hẹn đó, theo đúng pháp luật về bảo vệ dữ liệu cá nhân.',
          'Bạn chỉ mời người thật sự làm ở cửa hàng, cho họ biết thông tin của họ được dùng ở đây, và gỡ quyền khi họ nghỉ việc. Nhân viên cũng phải giữ kín thông tin của khách như bạn.',
          'Dữ liệu cửa hàng thuộc về bạn. Bạn cho phép HENLICH online lưu trữ và hiển thị thông tin cửa hàng trên trang đặt lịch để cung cấp dịch vụ.',
        ],
      },
      {
        heading: '3. Khách đặt lịch',
        items: [
          'Bạn nhập đúng họ tên và số điện thoại của mình. Việc cung cấp dịch vụ là giữa bạn và cửa hàng; HENLICH online chỉ là công cụ đặt lịch.',
          'Bạn đổi giờ hoặc huỷ online được trước hạn chót cửa hàng đặt ra; sau hạn đó, vui lòng liên hệ cửa hàng.',
          'Mỗi số điện thoại chỉ có một số lịch sắp tới nhất định tại mỗi cửa hàng.',
        ],
      },
      {
        heading: '4. Những việc không được làm',
        items: [
          'Đặt lịch giả, đặt lịch bằng thông tin của người khác hoặc spam.',
          'Đăng nội dung vi phạm pháp luật, lừa đảo hoặc xâm phạm quyền của người khác.',
          'Thu thập dữ liệu tự động, dò lỗi, tấn công hay làm quá tải hệ thống.',
        ],
        paragraphs: [
          'Chúng tôi có thể tạm khoá hoặc đóng tài khoản, gỡ trang cửa hàng vi phạm các điều trên.',
        ],
      },
      {
        heading: '5. Ngừng sử dụng',
        paragraphs: [
          'Chủ cửa hàng có thể ngừng dùng HENLICH online bất cứ lúc nào và yêu cầu xoá dữ liệu qua {email}. Nếu HENLICH online ngừng cung cấp dịch vụ, chúng tôi sẽ báo trước ít nhất 30 ngày để bạn lấy lại dữ liệu.',
        ],
      },
      {
        heading: '6. Trách nhiệm',
        paragraphs: [
          'Trong giai đoạn beta, HENLICH online được cung cấp như hiện có. Trong phạm vi pháp luật cho phép, HENLICH online không chịu trách nhiệm về tranh chấp giữa cửa hàng và khách, về thiệt hại gián tiếp, hay về việc mất doanh thu do dịch vụ gián đoạn.',
        ],
      },
      {
        heading: '7. Thay đổi điều khoản',
        paragraphs: [
          'Khi điều khoản thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo. Thay đổi quan trọng sẽ được báo cho chủ cửa hàng trước khi áp dụng. Tiếp tục dùng HENLICH online sau đó nghĩa là bạn đồng ý với điều khoản mới.',
        ],
      },
      {
        heading: '8. Luật áp dụng và liên hệ',
        paragraphs: [
          'Các điều khoản này theo pháp luật Việt Nam. Mọi câu hỏi hoặc khiếu nại: {email}.',
        ],
      },
    ],
  },
  en: {
    title: 'Terms of service',
    updated: 'Last updated 26 December 2026',
    intro: [
      "These terms apply when you use HENLICH online: store owners and their staff using the admin, and customers using a store's booking page. By using HENLICH online you agree to these terms and to the Privacy policy.",
    ],
    sections: [
      {
        heading: '1. The service',
        paragraphs: [
          'HENLICH online gives a store its own booking page and tools to manage bookings, services, opening hours and staff. HENLICH online is in beta: it is free for now, features may change and there may be interruptions. We back up data every day but do not promise the service will always be available.',
        ],
      },
      {
        heading: '2. Store owner accounts',
        items: [
          'Give accurate details and keep your password secret; you are responsible for everything done with your account.',
          'You are responsible for the services, prices and opening hours on your booking page, and for serving the customers who book.',
          "Use customers' details only to serve and contact them about their booking, as personal data protection law requires.",
          "Invite only people who work at your store, let them know their details are used here, and remove their access when they leave. Your staff must protect customers' details as you do.",
          "Your store's data belongs to you. You let HENLICH online store it and show your store's details on its booking page to provide the service.",
        ],
      },
      {
        heading: '3. Customers',
        items: [
          'Enter your own name and phone number. The service itself is between you and the store; HENLICH online is only the booking tool.',
          'You can reschedule or cancel online until the deadline the store sets; after that, please contact the store.',
          'Each phone number can have a limited number of upcoming bookings at each store.',
        ],
      },
      {
        heading: '4. Not allowed',
        items: [
          "Fake bookings, booking with someone else's details, or spam.",
          'Unlawful, fraudulent or infringing content.',
          'Scraping, probing for vulnerabilities, attacking or overloading the service.',
        ],
        paragraphs: [
          'We may suspend or close accounts and remove store pages that break these rules.',
        ],
      },
      {
        heading: '5. Leaving',
        paragraphs: [
          "Store owners can stop using HENLICH online at any time and ask for their data to be deleted at {email}. If HENLICH online shuts down, we will give at least 30 days' notice so you can take your data.",
        ],
      },
      {
        heading: '6. Liability',
        paragraphs: [
          'During the beta HENLICH online is provided as is. As far as the law allows, HENLICH online is not liable for disputes between stores and customers, indirect damage, or lost revenue caused by interruptions.',
        ],
      },
      {
        heading: '7. Changes',
        paragraphs: [
          'When these terms change, the date at the top changes too. Store owners are told about important changes before they apply. Using HENLICH online after that means you accept the new terms.',
        ],
      },
      {
        heading: '8. Law and contact',
        paragraphs: [
          'These terms are governed by Vietnamese law. Questions or complaints: {email}.',
        ],
      },
    ],
  },
}

export function legalDocument(
  kind: 'privacy' | 'terms',
  locale: string,
  email: string,
): LegalDocument {
  const doc = (kind === 'privacy' ? privacy : terms)[
    locale === 'vi' ? 'vi' : 'en'
  ]
  const fill = (text: string) => text.replaceAll('{email}', email)
  return {
    ...doc,
    intro: doc.intro.map(fill),
    sections: doc.sections.map((section) => ({
      ...section,
      paragraphs: section.paragraphs?.map(fill),
      items: section.items?.map(fill),
    })),
  }
}
