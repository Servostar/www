import Link from 'next/link';
import CopyrightIcon from '@iconify-react/mdi/copyright';
import GithubIcon from '@iconify-react/simple-icons/github';
import MantineIcon from '@iconify-react/simple-icons/mantine';
import NextdotjsIcon from '@iconify-react/simple-icons/nextdotjs';
import { Container, Text, Grid, Group, Stack, Title, Divider } from '@mantine/core';

export function SiteFooter() {
  return (
    <Group
      align="stretch"
      pt={72}
      pb={72}
      style={{
        background: 'var(--header-bg)',
      }}
    >
      <Container w="100%">
        <Grid p="md">
          <Grid.Col span={4}>
            <Stack gap="xs">
              <Title order={4}>Contact</Title>
              <Link href="mailto://admin@mnths.de">admin@mnths.de</Link>
            </Stack>
          </Grid.Col>

          <Grid.Col span={4}>
            <Stack gap="xs">
              <Title order={4}>Made with</Title>
              <Group gap="xs">
                <MantineIcon height="1.5em" />
                <Text fz="md">Mantine</Text>
              </Group>
              <Group gap="xs">
                <NextdotjsIcon height="1.5em" />
                <Text fz="md">Next.js</Text>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={4}>
            <Stack gap="xs">
              <Title order={4}>Copyright</Title>
              <Group gap={6}>
                <CopyrightIcon height="1em" />
                <Text>{new Date().getFullYear()}&nbsp; Sven Vogel</Text>
              </Group>
              <Group gap="xs">
                <GithubIcon height="1.5em" />
                <Link href="https://github.com/Servostar/www">This page is open source</Link>
              </Group>
            </Stack>
          </Grid.Col>
        </Grid>

        <Divider my="lg" color="#646464" />

        <Text pt="xs" c="#646464">
          This site is served by GitHub pages.
        </Text>
        <Text pt="xs" c="#646464" ff="monospace" fz="xs">
          HEAD {process.env.NEXT_PUBLIC_COMMIT_HASH} <br />
          UTC+1 {process.env.NEXT_PUBLIC_BUILD_TIME}
        </Text>
      </Container>
    </Group>
  );
}
