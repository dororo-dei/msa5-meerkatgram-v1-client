import dayjs from 'dayjs';

export const dateFormatToYYYYMMDDHHmm = (val) => dayjs(val).format('YYYY-MM-DD HH:mm');
