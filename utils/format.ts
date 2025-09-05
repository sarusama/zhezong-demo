// 周类型格式0
type WEEK0Type = '周日' | '周一' | '周二' | '周三' | '周四' | '周五' | '周六';
// 周类型格式1
type WEEK1Type = '星期天' | '星期一' | '星期二' | '星期三' | '星期四' | '星期五' | '星期六';

// 周几
const WEEK0: Array<WEEK0Type> = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
// 星期几
const WEEK1: Array<WEEK1Type> = [
  '星期天',
  '星期一',
  '星期二',
  '星期三',
  '星期四',
  '星期五',
  '星期六',
];

const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * 格式化日期与时间
 * @param { Date } date
 * @param { string } format 例如'yyyy-MM-dd hh:mm:ss'
 */
const formatDate = (date: Date | number, format: string) => {
  if (!date || !format) {
    return '';
  }
  const newDate = date instanceof Date ? date : new Date(date);
  let formatedDate = format;
  const hasYear = /(y+)/.test(formatedDate);

  const o: Record<string, number | string> = {
    'EM': MONTH[newDate.getMonth()],
    'M+': newDate.getMonth() + 1, // month
    'd+': newDate.getDate(), // day
    'h+': newDate.getHours(), // hour
    'H+': newDate.getHours(), // hour
    'm+': newDate.getMinutes(), // minute
    's+': newDate.getSeconds(), // second
    'q+': Math.floor((newDate.getMonth() + 3) / 3), // quarter
    'D+': newDate.getDay(), // 周几
    'W+': WEEK0[newDate.getDay()], // 周几
    'w+': WEEK1[newDate.getDay()], // 星期几
    'ms+': newDate.getMilliseconds(), // millisecond
  };

  if (hasYear) {
    const yearRegExp = formatedDate.match(/(y+)/);

    if (yearRegExp && yearRegExp.length > 0) {
      formatedDate = formatedDate.replace(
        yearRegExp[1],
        `${newDate.getFullYear()}`.substring(4 - yearRegExp[1].length)
      );
    }
  }

  if (o) {
    const keys: Array<string> = Object.keys(o);

    keys.forEach((key) => {
      const has = new RegExp(`(${key})`).test(formatedDate);
      if (has) {
        const regExp = formatedDate.match(`(${key})`);
        if (regExp && regExp.length > 0) {
          const matchReg = regExp[1];
          let data: number | string = '';

          if (key) {
            data = o[key].toString();
          }

          formatedDate = formatedDate.replace(
            matchReg,
            matchReg.length === 1 || key === 'EM' ? data : `00${data}`.substring(data.length)
          );
        }
      }
    });
  }

  return formatedDate;
};

export { formatDate };
