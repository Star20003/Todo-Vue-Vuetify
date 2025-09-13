import * as yup from 'yup'

export const fixedTimeSchema = yup.object({
    title: yup
        .string()
        .required('لطفاً عنوان را وارد کنید')
        .min(3, 'عنوان باید حداقل ۳ کاراکتر باشد')
        .max(100, 'عنوان نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد'),

    dateTime: yup
        .date()
        .required('لطفاً تاریخ و ساعت را وارد کنید'),
    
    reminder: yup
        .number()
        .oneOf([0, 5, 10, 15, 30, 60], 'زمان یادآور انتخاب شده معتبر نیست'),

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