import * as yup from 'yup'

export const timeRangedSchema = yup.object({
  title: yup
    .string()
    .required('لطفاً عنوان را وارد کنید')
    .min(3, 'عنوان باید حداقل ۳ کاراکتر باشد')
    .max(100, 'عنوان نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد'),

  startsAt: yup
    .date()
    .required('لطفاً تاریخ و ساعت شروع را وارد کنید'),

  endsAt: yup.date()
    .required('لطفاً تاریخ و ساعت پایان را وارد کنید')
    .min(yup.ref('startsAt'), 'تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد'),

  reputation: yup
    .array()
    .of(yup.number().min(0).max(6))
    .optional(),

  priority: yup
    .string()
    .oneOf(['کم', 'متوسط', 'زیاد'], 'اولویت انتخاب شده معتبر نیست')
    .required('لطفاً اولویت را انتخاب کنید'),

  category: yup
    .array()
    .of(yup.string().oneOf(['کاری', 'شخصی', 'آکادمیک', 'سلامتی', 'سایر']))
    .min(1, 'حداقل یک دسته‌بندی انتخاب کنید')
    .required('لطفاً دسته‌بندی را انتخاب کنید'),

  description: yup
    .string()
    .max(500, 'توضیحات نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد')
    .nullable()
})
