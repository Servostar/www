import { ReactNode } from 'react';
import Link from 'next/link';
import { Text, Group, BackgroundImage, AspectRatio, Tilt } from '@mantine/core';

interface CloudBackground {
  src: string;
  ratio: number;
  offset: number;
}

export const CLOUD_BACKGROUNDS: CloudBackground[] = [
  {
    src: '/svg/clouds/type-a.svg',
    ratio: 56.63242 / 24.502304,
    offset: 35,
  },
  {
    src: '/svg/clouds/type-b.svg',
    ratio: 54.065136 / 23.427668,
    offset: 40,
  },
  {
    src: '/svg/clouds/type-c.svg',
    ratio: 49.550976 / 23.674771,
    offset: 25,
  },
  {
    src: '/svg/clouds/type-d.svg',
    ratio: 43.342583 / 22.13271,
    offset: 20,
  },
];

function serviceLink(
  icon: ReactNode,
  name: string,
  href: string,
  background: CloudBackground | null,
  color: string
) {
  return (
    <Link href={href}>
      <Group justify="center" align="center" h="100%" gap="xs" pt={background?.offset}>
        {icon}
        <Text
          c={color}
          fw="bold"
          fz={{
            base: 24,
            md: 36,
          }}
        >
          {name}
        </Text>
      </Group>
    </Link>
  );
}

export function CloudService(
  icon: ReactNode,
  name: string,
  href: string,
  background: CloudBackground | null,
  color: string = 'black'
) {
  if (background) {
    return (
      <Tilt mx="auto">
        <AspectRatio
          ratio={background.ratio}
          w={{
            base: 250,
            md: 400,
          }}
          style={{
            zIndex: 50,
          }}
        >
          <BackgroundImage src={background.src}>
            {serviceLink(icon, name, href, background, color)}
          </BackgroundImage>
        </AspectRatio>
      </Tilt>
    );
  }
  return serviceLink(icon, name, href, background, color);
}
