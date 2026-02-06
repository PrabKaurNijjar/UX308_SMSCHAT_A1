import { Order } from "../Order.js";

describe("Assignment 1 Indian Takeout bot", function () {
  it("basic order for an item", function () {
    const oOrder = new Order("999-999-9999");
    oOrder.handleInput("hi");
    const aResults = oOrder.handleInput("order butter chicken size medium spice hot");
    expect(aResults.join(" ").toLowerCase()).toContain("added butter chicken");
  });

  it("second item order", function () {
    const oOrder = new Order("999-999-9999");
    oOrder.handleInput("hi");
    oOrder.handleInput("order butter chicken size small spice mild");
    const aResults = oOrder.handleInput("order biryani size large toppings raita");
    expect(aResults.join(" ").toLowerCase()).toContain("added chicken biryani");
  });

  it("upsell item drink", function () {
    const oOrder = new Order("999-999-9999");
    oOrder.handleInput("hi");
    oOrder.handleInput("order biryani size medium toppings friedonions");
    const aResults = oOrder.handleInput("drink mango lassi");
    expect(aResults.join(" ").toLowerCase()).toContain("added drink");
    expect(aResults.join(" ").toLowerCase()).toContain("mango lassi");
  });
});
