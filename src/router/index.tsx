import React from "react";
import { Switch, Route } from "react-router";
// Pages
import Dashboard from "pages/Dashboard";

const Router: React.FC = () => (
  <Switch>
    <Route exact path="/" component={Dashboard} />
  </Switch>
);

export default Router;
