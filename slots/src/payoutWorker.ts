// Runs SlotKit's own TypeScript rules in a web worker, so the page stays responsive.
import { readMachine } from '@slotkit/machine/MachineReader';
import { simulatePayout } from '@slotkit/flow/PayoutSimulator';

const LINE_BET_INDEX = 0;

self.onmessage = (message: MessageEvent) =>
{
    const { machineText, paidSpins, seed } = message.data;
    self.postMessage(measure(machineText, paidSpins, seed));
};

function measure(machineText: string, paidSpins: number, seed: number): object
{
    let machineData = null;
    try
    {
        machineData = JSON.parse(machineText);
    }
    catch (error)
    {
        return { problems: [`This is not valid JSON: ${(error as Error).message}`] };
    }

    try
    {
        const { machine, problems } = readMachine(machineData);
        if (!machine)
        {
            return { problems };
        }
        const startTime = performance.now();
        const report = simulatePayout(machine, paidSpins, seed, LINE_BET_INDEX);
        return {
            problems: [],
            returnPercent: report.returnPercent,
            hitPercent: report.hitPercent,
            paidSpins: report.paidSpins,
            freeSpins: report.freeSpins,
            milliseconds: performance.now() - startTime,
        };
    }
    catch (error)
    {
        return { problems: [`The machine could not be played: ${(error as Error).message}`] };
    }
}
