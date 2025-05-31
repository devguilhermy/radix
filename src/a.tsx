import { DropdownMenu, AlertDialog } from 'radix-ui';

import { Button } from '@radix-ui/themes';

export default function A() {
    return (
        <div className="flex items-center justify-center">
            <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                    <Button>Open me</Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                    <DropdownMenu.Item>Item 1</DropdownMenu.Item>
                    <DropdownMenu.Item>Item 2</DropdownMenu.Item>
                    <DropdownMenu.Item>Item 3</DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Root>

            <AlertDialog.Root>
                <AlertDialog.Trigger>
                    <Button variant="solid">Delete</Button>
                </AlertDialog.Trigger>
                <AlertDialog.Content>
                    <AlertDialog.Title>Really wanna delete</AlertDialog.Title>

                    <div className="flex justify-end gap-2">
                        <AlertDialog.Cancel>
                            <Button variant="soft">Nevermind</Button>
                        </AlertDialog.Cancel>
                        <AlertDialog.Action onClick={() => alert('oi')}>
                            <Button variant="classic">Do it!</Button>
                        </AlertDialog.Action>
                    </div>
                </AlertDialog.Content>
            </AlertDialog.Root>
        </div>
    );
}
