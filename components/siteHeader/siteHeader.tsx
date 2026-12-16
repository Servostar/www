import GithubIcon from '@iconify-react/simple-icons/github';
import { Text, Group, Stack, Flex, Container } from '@mantine/core';

export function SiteHeader() {
  return (
    <header
      style={{
        zIndex: 100,
        position: 'fixed',
        height: 'var(--header-height)',
        width: '100vw',
        backgroundColor: 'var(--header-bg)',
        color: 'var(--foreground)',
      }}
    >
      <Container h="100%">
        <Flex h="100%" align="center">
          <Stack gap={0}>
            <Text ff="Montserrat" fz={26} mt={-8} fw="bold">
              mnths cloud
            </Text>
            <Text ff="Montserrat" fz={14} mt={-8} ml={22}>
              PROJECT
            </Text>
          </Stack>
          <Group ml="auto" gap="xs">
            <GithubIcon height="1.5em" />
            <Text fz="xl" fw="bold">
              IaC Mirror
            </Text>
          </Group>
        </Flex>
      </Container>
    </header>
  );
}
