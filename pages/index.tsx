import ForgejoIcon from '@iconify-react/simple-icons/forgejo';
import HedgedocIcon from '@iconify-react/simple-icons/hedgedoc';
import JellyfinIcon from '@iconify-react/simple-icons/jellyfin';
import NextcloudIcon from '@iconify-react/simple-icons/nextcloud';
import UpptimeIcon from '@iconify-react/simple-icons/upptime';
import {
  Text,
  Image,
  Flex,
  Stack,
  Grid,
  Title,
  Container,
  AspectRatio,
  BackgroundImage,
  Center,
  Space,
} from '@mantine/core';
import { CloudService, CLOUD_BACKGROUNDS } from '@/components/cloudService/cloudService';
import { SiteFooter } from '@/components/siteFooter/siteFooter';
import { SiteHeader } from '@/components/siteHeader/siteHeader';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <Space h="var(--header-height)" />
      <Stack
        align="stretch"
        gap={0}
        style={{
          backgroundColor: 'var(--background)',
          color: 'var(--foreground)',
        }}
      >
        <Stack
          style={{
            height: 'calc(100vh - var(--header-height))',
          }}
        >
          <Flex
            pos="absolute"
            w="100%"
            style={{
              backgroundImage: 'linear-gradient(#344cbb, #3a7cf2)',
              height: 'calc(100% - var(--header-height) - 100pt)',
            }}
          >
            <Image
              alt="Simple vector mountain scape."
              src="/svg/mountain-range.svg"
              pos="absolute"
              radius={0}
              mb="-2px"
              bottom={0}
              w="100%"
              style={{
                zIndex: 1,
              }}
            />
            <Image
              alt="Image of a mountain with clouds in the background format a bunny."
              src="/svg/montehaselino.svg"
              radius={0}
              mb="-2px"
              mt="auto"
              mx="auto"
              w="75%"
              fit="contain"
              style={{
                zIndex: 2,
              }}
            />
          </Flex>

          <Grid mx="xl" grow gap="xl" h="100%" overflow="hidden" pt="xl" style={{ zIndex: 50 }}>
            <Grid.Col span={6} align="center">
              <Flex>
                {CloudService(
                  <JellyfinIcon color="black" height="36pt" />,
                  'Jellyfin',
                  'https://media.mnths.de',
                  CLOUD_BACKGROUNDS[1]
                )}
              </Flex>
            </Grid.Col>
            <Grid.Col span={6} align="center">
              <Flex>
                {CloudService(
                  <HedgedocIcon color="black" height="36pt" />,
                  'HedgeDoc',
                  'https://hedgedoc.mnths.de',
                  CLOUD_BACKGROUNDS[3]
                )}
              </Flex>
            </Grid.Col>
            <Grid.Col span={4} align="center">
              <Flex>
                {CloudService(
                  <NextcloudIcon color="black" height="45pt" />,
                  'Nextcloud',
                  'https://cloud.mnths.de',
                  CLOUD_BACKGROUNDS[0]
                )}
              </Flex>
            </Grid.Col>
            <Grid.Col span={4} />
            <Grid.Col span={4} align="center">
              <Flex>
                {CloudService(
                  <ForgejoIcon color="black" height="36pt" />,
                  'Forgejo',
                  'https://sw.mnths.de',
                  CLOUD_BACKGROUNDS[2]
                )}
              </Flex>
            </Grid.Col>
          </Grid>

          <Container mb="md" h="calc(100pt)">
            <Title>Montehaselino</Title>
            <Text>
              IaC passion project hosting opensource cloud services and showcases.
              <br />
              Where is the montehaselino? - See it here.
            </Text>
          </Container>
        </Stack>

        <AspectRatio ratio={210 / 120.50093} mt="50pt">
          <BackgroundImage src="/svg/cavern.svg">
            <Center my="auto" h="100%" pt="20%">
              {CloudService(
                <UpptimeIcon height="30pt" />,
                'Upptime',
                'https://status.mnths.de',
                null,
                'white'
              )}
            </Center>
          </BackgroundImage>
        </AspectRatio>

        <SiteFooter />
      </Stack>
    </>
  );
}
