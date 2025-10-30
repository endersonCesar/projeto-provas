module.exports = {
    apps: [
      {
        name: "controle-estoque-tom",
        script: "npm",
        args: "run serve",
        env: {
          PORT: 3000, // Substitua por sua porta desejada
          NODE_ENV: "production",
        },
      },
    ],
  };
  