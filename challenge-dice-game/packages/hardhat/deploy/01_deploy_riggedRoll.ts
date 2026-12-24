import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    // Uncomment to deploy RiggedRoll contract
    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    // Please replace the text "Your Address" with your own address.
    try {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: ["0xaCf821384CEb3D4727F3C00ebe9983c26851b2FB"],
        account: env.namedAccounts.deployer,
      });
    } catch (err) {
      console.log(err);
    }
    void diceGameAddress;
    void artifacts;
  },
  { tags: ["RiggedRoll"] },
);
