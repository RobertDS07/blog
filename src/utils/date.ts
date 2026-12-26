import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export const toDate = (value: string) => new Date(value.replace(/-/g, "/"));

export const formatLongDate = (value: string) =>
  format(toDate(value), "d 'de' MMMM 'de' yyyy", { locale: ptBR });

export const formatShortDate = (value: string) =>
  format(toDate(value), "dd MMM", { locale: ptBR }).replace(".", "");

export const toISODate = (value: string) => format(toDate(value), "yyyy-MM-dd");

export const groupByYear = <T>(items: T[], getDate: (item: T) => string) =>
  items.reduce<{ year: number; items: T[] }[]>((groups, item) => {
    const year = toDate(getDate(item)).getFullYear();
    const group = groups.find((current) => current.year === year);

    if (group) {
      group.items.push(item);
      return groups;
    }

    return [...groups, { year, items: [item] }];
  }, []);
