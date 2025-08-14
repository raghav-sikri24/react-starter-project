import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./react-calendar.css";

interface CustomCalendarProps {
  onChange: (value: any) => void;
  value: Date | null;
  className?: string;
  minDate?: Date;
  maxDate?: Date;
  tileDisabled?: ({ date, view }: { date: Date; view: string }) => boolean;
  tileClassName?: ({ date, view }: { date: Date; view: string }) => string;
}

export default function CustomCalendar({
  onChange,
  value,
  className = "",
  minDate,
  maxDate,
  tileDisabled,
  tileClassName,
}: CustomCalendarProps) {
  return (
    <Calendar
      onChange={onChange}
      value={value}
      className={`react-calendar ${className}`}
      view="month"
      defaultView="month"
      maxDetail="month"
      minDetail="month"
      locale="en-US"
      showWeekNumbers={false}
      formatShortWeekday={(locale, date) => {
        void locale;
        const weekdays = ["S", "M", "T", "W", "T", "F", "S"];
        return weekdays[date.getDay()] || "S";
      }}
      tileDisabled={tileDisabled || (({ view }) => view !== "month")}
      tileClassName={tileClassName}
      minDate={minDate}
      maxDate={maxDate}
    />
  );
}
