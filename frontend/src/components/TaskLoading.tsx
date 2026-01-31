import { Skeleton } from "@/components/ui/skeleton";
import { Item, ItemMedia, ItemContent } from "@/components/ui/item";

interface Props {
  length: number;
}

export function TaskLoading(props: Props) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-end">
        <Skeleton className="h-10 w-28" />
      </div>
      {new Array(props.length).fill(undefined).map((_, i) => (
        <Item variant="outline" key={i}>
          <ItemMedia variant="icon">
            <Skeleton />
          </ItemMedia>
          <ItemContent>
            <Skeleton className="h-4 w-30" />
            <Skeleton className="h-6 w-60" />
          </ItemContent>
        </Item>
      ))}
    </div>
  );
}
