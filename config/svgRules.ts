const iconsInclude = /src\/(components\/.*\/icons\/|assets\/icons\/)/;
const issuer = /\.(js|ts)x?$/;

function createSvgRules({ withIssuer }: { withIssuer: boolean }) {
  return [
    {
      test: /\.svg$/,
      ...(withIssuer ? { issuer } : {}),
      include: iconsInclude,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            svgo: false,
          },
        },
      ],
    },
    {
      test: /\.svg$/,
      ...(withIssuer ? { issuer } : {}),
      exclude: iconsInclude,
      type: 'asset/resource',
    },
  ];
}

export const svgRules = createSvgRules({ withIssuer: true });
export const svgRulesStorybook = createSvgRules({ withIssuer: false });
