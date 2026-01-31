import {
  Item,
  ItemMedia,
  ItemTitle,
  ItemContent,
  ItemDescription,
} from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";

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
            <ItemTitle>
              <Skeleton className="h-4 w-30" />
            </ItemTitle>
            <ItemDescription>
              <Skeleton className="h-6 w-60" />
            </ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  );
}
