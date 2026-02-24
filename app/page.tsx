"use client";
import { useState } from "react";
import css from "./Home.module.css";

import CafeInfo from "@/components/CafeInfo/CafeInfo";
import VoteOptions from "@/components/VoteOptions/VoteOptions";
import VoteStats from "@/components/VoteStats/VoteStats";
import Notification from "@/components/Notification/Notification";

import { Votes, VoteType } from "./types/votes";

export default function Home() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const onVote = (key: keyof Votes) => {
    setVotes({
      ...votes,
      [key]: votes[key] + 1,
    });
  };

  const onReset = () => {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;
  const canReset = totalVotes > 0;

  return (
    <>
      <div className={css.app}>
        <CafeInfo />
        <VoteOptions onVote={onVote} onReset={onReset} canReset={canReset} />

        {totalVotes > 0 ? (
          <VoteStats
            votes={votes}
            totalVotes={totalVotes}
            positiveRate={positiveRate}
          />
        ) : (
          <Notification />
        )}
      </div>
    </>
  );
}
