export const getEventStatus = (startDateString?: string, endDateString?: string) => {
  if (!startDateString) return { status: null, formattedDate: '' };
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = new Date(startDateString);
  const endDate = endDateString ? new Date(endDateString) : startDate;

  // Adjust for timezone offset to treat the date as local
  startDate.setMinutes(startDate.getMinutes() + startDate.getTimezoneOffset());
  endDate.setMinutes(endDate.getMinutes() + endDate.getTimezoneOffset());
  
  let status: 'Upcoming' | 'Ongoing' | 'Ended';

  if (today < startDate) {
    status = 'Upcoming';
  } else if (today >= startDate && today <= endDate) {
    status = 'Ongoing';
  } else {
    status = 'Ended';
  }

  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const yearOption: Intl.DateTimeFormatOptions = { year: 'numeric' };
  
  let formattedDate = startDate.toLocaleDateString('en-US', { ...options, ...yearOption });

  if (endDateString && startDateString !== endDateString) {
      const startYear = startDate.getFullYear();
      const endYear = endDate.getFullYear();
      const startMonth = startDate.getMonth();
      const endMonth = endDate.getMonth();
      
      if (startYear !== endYear) {
        formattedDate = `${startDate.toLocaleDateString('en-US', { ...options, ...yearOption })} - ${endDate.toLocaleDateString('en-US', { ...options, ...yearOption })}`;
      } else if (startMonth !== endMonth) {
        formattedDate = `${startDate.toLocaleDateString('en-US', { ...options })} - ${endDate.toLocaleDateString('en-US', { ...options, ...yearOption })}`;
      } else {
        formattedDate = `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { day: 'numeric', year: 'numeric' })}`;
      }
  }

  return { status, formattedDate };
};
