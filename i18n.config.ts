export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  messages: {
    en: {
      nav: {
        product: 'Product',
        pricing: 'Pricing',
        about_us: 'About us',
      },
      button: {
        sign_in: 'Sign in',
      },
      home: {
        quote: 'Serve your business',
        sub_quote:
          'We are a professional team specializing in providing services: website management and scheduling services for spa, beauty, dental, barbershop...',
      },
      service: {
        spa: { name: 'Spa' },
        beauty_salon: { name: 'Spa, Beauty Salon' },
        barbershop: { name: 'Barber Shop' },
        // spa: { name: 'Spa' },
        // spa: { name: 'Spa' },
        // spa: { name: 'Spa' },
        // spa: { name: 'Spa' },
        // spa: { name: 'Spa' },
        // spa: { name: 'Spa' },
      },
    },
    vi: {
      nav: {
        product: 'Sản phẩm',
        pricing: 'Bảng giá',
        about_us: 'Về chúng tôi',
      },
      button: {
        sign_in: 'Đăng ký',
      },
      home: {
        quote: 'Phụ vụ việc kinh doanh của bạn',
        sub_quote:
          'Chúng tôi là một đội ngũ chuyên nghiệp chuyên cung cấp các dịch vụ quản lý website và đặt lịch dịch vụ cho các spa, thẩm mỹ viện, nha khoa, tiệm cắt tóc...',
      },
    },
  },
}))
