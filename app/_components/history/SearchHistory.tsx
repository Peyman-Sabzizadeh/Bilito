"use client";

import Container from "../Container";
import { useState } from "react";
import NavigationButton from "./components/NavigationButton";
import SearchHistoryHeader from "./components/SearchHistoryHeader";
import HistorySwiper from "./components/HistorySwiper";
import EmptyHistory from "./components/EmptyHistory";
import useSearchHistory from "@/_hooks/useSearchHistory";
import SearchHistorySkeleton from "./components/SearchHistorySkeleton";

export default function SearchHistory() {
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const { history, isLoading, removeItem, clearAll } = useSearchHistory();
  const isEmpty = history.length === 0;
  if (isLoading) return <SearchHistorySkeleton />;

  return (
    <Container className="flex flex-col gap-4 pt-6">
      <SearchHistoryHeader clearAll={clearAll} isEmpty={isEmpty} />
      {!isEmpty ? (
        <div className="flex gap-9">
          <NavigationButton type="prev" setElement={setPrevEl} />
          <HistorySwiper
            nextEl={nextEl}
            prevEl={prevEl}
            history={history}
            removeItem={removeItem}
          />
          <NavigationButton type="next" setElement={setNextEl} />
        </div>
      ) : (
        <EmptyHistory />
      )}
    </Container>
  );
}
