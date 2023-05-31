import React, { useEffect, useState } from "react";
import moment from "moment";
import { io } from "socket.io-client";
import { LeagueType } from "types/league.type";
import { InPlayType } from "types/in-play.type";
import { WEBSOCKET_URL } from "constants/constants";

import "./style.scss";

export const socket = io(WEBSOCKET_URL);

const Dashboard: React.FC = () => {
  const [overviewData, setOverviewData] = useState<{
    league: LeagueType,
    inPlays: InPlayType[]
  }[]>([]);
  useEffect(() => {
    socket.emit("get-in-play");
    socket.on("get-in-play", (data) => {
      setOverviewData(data);
    });
  }, []);

  return (
    <div className="dashboard-wrapper">
      <div className="header">In Play Live Scores</div>
      <div className="table-wrapper">
        {overviewData.map(({ league, inPlays }) => (
          <div key={league.id} className="table-row">
            <div className="league-header">
              <div className="league-emblem-wrapper"><img className="league-emblem" src={league.image_path} alt="league_emblem" /></div>
              <div className="league-name">{league.name}</div>
              {league.country.image_path && (
                <div className="national-flag">
                  <img src={league.country.image_path} alt="league_country" />
                </div>
              )}
            </div>
            {inPlays.map((inPlay) => (
              <div key={inPlay.id} className="match-row">
                <div className="match-participant">
                  {inPlay.participants[0].name}
                  <img src={inPlay.participants[0].image_path} alt="team_emblem" />
                </div>
                <div className="match-score">
                  {inPlay.scores
                    .find((score) => score.participant.id === inPlay.participants[0].id)
                    ?.score.goals}
                  <span>-</span>
                  {inPlay.scores
                    .find((score) => score.participant.id === inPlay.participants[1].id)
                    ?.score.goals}
                </div>
                <div className="match-participant">
                  <img src={inPlay.participants[1].image_path} alt="team_emblem" />
                  {inPlay.participants[1].name}
                  <div className="left-minutes">
                    {(() => {
                      const diff = moment(inPlay.starting_at_timestamp * 1000).diff(new Date(), "minutes");
                      return new Date(inPlay.starting_at_timestamp * 1000) > new Date()
                        ? `${diff} minute${diff > 1 ? "s" : ""} left to start`
                        : inPlay.result_info || `${diff * -1} min`;
                    })()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
