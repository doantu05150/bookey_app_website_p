// Only describe what the product does today; planned features go under `soon`.
export default defineI18nConfig(() => ({
  legacy: false,
  messages: {
    en: {
      seo: {
        tagline: 'Online booking for spas and salons',
        description:
          'A booking page your customers use 24/7, email reminders and one calendar for spas, salons, barbershops, nail studios and dental clinics.',
        image_alt: 'HENLICH online booking page on a phone',
        home: {
          title: 'Online booking for spas and salons',
          description:
            'Share one link and let customers book by themselves, day or night. You manage every booking in one place.',
        },
        pricing: {
          title: 'Pricing',
          description:
            'HENLICH online is free during the beta. No card needed.',
        },
      },
      nav: {
        product: 'Product',
        pricing: 'Pricing',
        about_us: 'About us',
        switch: 'Chuyển sang tiếng Việt',
      },
      button: {
        sign_up: 'Sign up',
        try_free: 'Try it free',
      },
      hero: {
        title: 'Let customers book your shop online',
        text: 'Share one link on Facebook or Zalo. Customers pick a service and a free time by themselves, and you see every booking in one place.',
        note: 'Free during the beta. No card needed.',
      },
      industries: {
        title: 'Made for appointment businesses',
        text: 'For shops where every customer needs their own time.',
        beauty_salon: 'Spa, beauty salon',
        barbershop: 'Barbershop',
        hair_salon: 'Hair salon',
        nail_salon: 'Nail salon',
        massage_services: 'Massage',
        dental_clinic: 'Dental clinic',
      },
      features: {
        title: 'What you get today',
        text: 'Everything here works now. What we are still building is listed below.',
        booking: {
          name: 'Online booking 24/7',
          text: 'Customers book from their phone without an account. A time that is taken is never offered twice.',
        },
        page: {
          name: 'Your own booking page',
          text: 'Your services, prices, opening hours and address on one page, with a link to share.',
        },
        email: {
          name: 'Email reminders',
          text: 'Customers who leave an email get a confirmation, then reminders 24 hours and 2 hours before.',
        },
        calendar: {
          name: 'One calendar',
          text: 'See the day or the week, add bookings from phone calls, move them or mark who came.',
        },
        rules: {
          name: 'Your rules',
          text: 'Set breaks and days off, how early customers must book and until when they can cancel.',
        },
        self: {
          name: 'Changes without calls',
          text: 'Customers move or cancel a booking themselves with their booking code and phone number.',
        },
        staff: {
          name: 'A calendar for everyone',
          text: 'Several customers at the same time, one per staff member. Each has their own services, shifts and days off.',
        },
        choose: {
          name: 'Customers pick who does it',
          text: 'They choose a staff member, or anyone who is free. Bookings for anyone go to whoever has the fewest that day.',
        },
        roles: {
          name: 'Accounts for your staff',
          text: 'Staff sign in on their phone and see only their own bookings. Managers see them all.',
        },
      },
      soon: {
        title: 'Coming soon',
        customers: {
          name: 'Customer profiles',
          text: 'Past visits and notes for every customer.',
        },
        reports: {
          name: 'Revenue reports',
          text: 'Revenue, popular services and busy hours.',
        },
      },
      steps: {
        title: 'Start in 4 steps',
        text: 'No technical knowledge needed.',
        account: {
          name: 'Create your account',
          text: 'Sign up and confirm your email.',
        },
        setup: {
          name: 'Set up your store',
          text: 'Add your services, prices and opening hours.',
        },
        share: {
          name: 'Share your link',
          text: 'Put it on Facebook, Zalo, Google Maps or your shop door.',
        },
        manage: {
          name: 'Take bookings',
          text: 'New bookings appear in your calendar and in your email.',
        },
      },
      why: {
        title: 'Why choose us',
        easy: {
          name: 'Easy to use',
          text: 'Made for phones first, in Vietnamese and English.',
        },
        privacy: {
          name: 'Careful with customer data',
          text: 'Customers see only their own booking, and only with its code and their phone number.',
        },
        seo: {
          name: 'Ready to share',
          text: 'Your booking page loads fast and shows a preview when shared.',
        },
      },
      trial: {
        title: 'Open your booking page today',
      },
      pricing: {
        title: 'Free during the beta',
        text: 'We are working with our first stores. Prices will be announced after the beta.',
        plan: 'Beta',
        price: '$0',
        page: 'Your own booking page',
        calendar: 'Booking calendar and store settings',
        staff: 'Up to 5 people, you included',
        email: 'Email confirmations and reminders',
        card: 'No card needed',
      },
      footer: {
        about:
          'Online booking for spas, salons, barbershops, nail studios and dental clinics.',
        product: 'Product',
        company: 'Company',
        features: 'Features',
        privacy: 'Privacy policy',
        terms: 'Terms of service',
        rights: 'All rights reserved.',
      },
    },
    vi: {
      seo: {
        tagline: 'Đặt lịch online cho spa, salon',
        description:
          'Trang đặt lịch cho khách dùng 24/7, email nhắc lịch và một nơi quản lý lịch hẹn cho spa, salon, tiệm cắt tóc, tiệm nail và nha khoa.',
        image_alt: 'Trang đặt lịch HENLICH online trên điện thoại',
        home: {
          title: 'Đặt lịch online cho spa, salon',
          description:
            'Gửi một link, khách tự đặt lịch cả ngày lẫn đêm. Bạn quản lý mọi lịch hẹn ở một nơi.',
        },
        pricing: {
          title: 'Bảng giá',
          description:
            'HENLICH online miễn phí trong thời gian beta. Không cần thẻ thanh toán.',
        },
      },
      nav: {
        product: 'Sản phẩm',
        pricing: 'Bảng giá',
        about_us: 'Về chúng tôi',
        switch: 'Switch to English',
      },
      button: {
        sign_up: 'Đăng ký',
        try_free: 'Dùng thử miễn phí',
      },
      hero: {
        title: 'Để khách tự đặt lịch ở tiệm của bạn',
        text: 'Gửi một link trên Facebook hoặc Zalo. Khách tự chọn dịch vụ và giờ còn trống, còn bạn xem mọi lịch hẹn ở một nơi.',
        note: 'Miễn phí trong thời gian beta. Không cần thẻ thanh toán.',
      },
      industries: {
        title: 'Dành cho tiệm nhận khách theo lịch hẹn',
        text: 'Cho những tiệm mà mỗi khách cần một khung giờ riêng.',
        beauty_salon: 'Spa, thẩm mỹ viện',
        barbershop: 'Tiệm cắt tóc nam',
        hair_salon: 'Salon tóc',
        nail_salon: 'Tiệm nail',
        massage_services: 'Massage',
        dental_clinic: 'Nha khoa',
      },
      features: {
        title: 'Những gì bạn dùng được ngay',
        text: 'Mọi thứ dưới đây đều đã dùng được. Những gì đang làm có ở phần bên dưới.',
        booking: {
          name: 'Đặt lịch online 24/7',
          text: 'Khách đặt ngay trên điện thoại, không cần tài khoản. Giờ đã có người đặt sẽ không hiện ra nữa.',
        },
        page: {
          name: 'Trang đặt lịch riêng',
          text: 'Dịch vụ, giá, giờ mở cửa và địa chỉ của tiệm trên một trang, có link để chia sẻ.',
        },
        email: {
          name: 'Email nhắc lịch',
          text: 'Khách để lại email sẽ nhận xác nhận, rồi được nhắc trước 24 giờ và 2 giờ.',
        },
        calendar: {
          name: 'Một lịch duy nhất',
          text: 'Xem theo ngày hoặc tuần, thêm lịch khách gọi điện, đổi giờ và đánh dấu khách đã đến.',
        },
        rules: {
          name: 'Luật của tiệm',
          text: 'Đặt giờ nghỉ, ngày nghỉ, khách phải đặt trước bao lâu và được huỷ đến khi nào.',
        },
        self: {
          name: 'Đổi lịch không cần gọi',
          text: 'Khách tự đổi giờ hoặc huỷ bằng mã lịch hẹn và số điện thoại.',
        },
        staff: {
          name: 'Lịch riêng từng nhân viên',
          text: 'Nhận nhiều khách cùng giờ, mỗi nhân viên một khách. Mỗi người có dịch vụ, ca làm và ngày nghỉ riêng.',
        },
        choose: {
          name: 'Khách chọn người làm',
          text: 'Khách chọn đích danh hoặc ai rảnh cũng được. Khi đó lịch được giao cho người có ít lịch nhất trong ngày.',
        },
        roles: {
          name: 'Tài khoản cho nhân viên',
          text: 'Nhân viên đăng nhập trên điện thoại và chỉ thấy lịch của mình. Quản lý thấy lịch của cả tiệm.',
        },
      },
      soon: {
        title: 'Sắp ra mắt',
        customers: {
          name: 'Hồ sơ khách hàng',
          text: 'Lịch sử đến tiệm và ghi chú của từng khách.',
        },
        reports: {
          name: 'Báo cáo doanh thu',
          text: 'Doanh thu, dịch vụ được đặt nhiều và giờ đông khách.',
        },
      },
      steps: {
        title: 'Bắt đầu với 4 bước',
        text: 'Không cần biết kỹ thuật.',
        account: {
          name: 'Tạo tài khoản',
          text: 'Đăng ký và xác nhận email.',
        },
        setup: {
          name: 'Thiết lập cửa hàng',
          text: 'Thêm dịch vụ, giá và giờ mở cửa.',
        },
        share: {
          name: 'Gửi link cho khách',
          text: 'Đăng link lên Facebook, Zalo, Google Maps hoặc dán ở cửa tiệm.',
        },
        manage: {
          name: 'Nhận lịch hẹn',
          text: 'Lịch mới hiện trong trang quản lý và gửi tới email của bạn.',
        },
      },
      why: {
        title: 'Vì sao chọn chúng tôi',
        easy: {
          name: 'Dễ dùng',
          text: 'Ưu tiên điện thoại, có tiếng Việt và tiếng Anh.',
        },
        privacy: {
          name: 'Giữ kín thông tin khách',
          text: 'Khách chỉ xem được lịch của mình, khi có mã lịch hẹn và số điện thoại.',
        },
        seo: {
          name: 'Sẵn sàng để chia sẻ',
          text: 'Trang đặt lịch tải nhanh và có phần xem trước khi chia sẻ.',
        },
      },
      trial: {
        title: 'Mở trang đặt lịch của bạn hôm nay',
      },
      pricing: {
        title: 'Miễn phí trong thời gian beta',
        text: 'Chúng tôi đang đồng hành cùng những cửa hàng đầu tiên. Bảng giá sẽ được công bố sau giai đoạn beta.',
        plan: 'Beta',
        price: '0 ₫',
        page: 'Trang đặt lịch riêng',
        calendar: 'Quản lý lịch hẹn và cài đặt cửa hàng',
        staff: 'Tối đa 5 người, gồm cả chủ tiệm',
        email: 'Email xác nhận và nhắc lịch',
        card: 'Không cần thẻ thanh toán',
      },
      footer: {
        about:
          'Đặt lịch online cho spa, salon, tiệm cắt tóc, tiệm nail và nha khoa.',
        product: 'Sản phẩm',
        company: 'Công ty',
        features: 'Tính năng',
        privacy: 'Chính sách bảo mật',
        terms: 'Điều khoản sử dụng',
        rights: 'Đã đăng ký bản quyền.',
      },
    },
  },
}))
