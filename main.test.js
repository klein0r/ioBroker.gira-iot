'use strict';

const { expect } = require('chai');
const { channels, convertValueForState } = require('./lib/gira-types');

const channel = name => channels[`de.gira.schema.channels.${name}`];

describe('gira-types', () => {
    it('describes every data point completely', () => {
        for (const [channelType, dataPoints] of Object.entries(channels)) {
            expect(dataPoints, channelType).to.be.an('object').that.is.not.empty;

            for (const [name, dp] of Object.entries(dataPoints)) {
                expect(dp.common.name, `${channelType} ${name}`).to.equal(name);
                expect(dp.common.type).to.be.oneOf(['boolean', 'number', 'string']);
                expect(dp.common.read || dp.common.write, `${channelType} ${name}`).to.equal(true);
            }
        }
    });

    it('extends the previous channel generation', () => {
        expect(channel('Switch2')).to.have.all.keys('OnOff', 'Status', 'Lock');
        expect(channel('Blind2')).to.include.all.keys('Position', 'Upper-Endstop', 'Lower-Endstop', 'Lock');
        expect(channel('Switch')).to.have.all.keys('OnOff');
    });

    it('knows temperature values', () => {
        expect(channel('Temperature')).to.have.all.keys('Temperature');
    });

    it('keeps 64 bit values lossless', () => {
        const { common, type } = channel('DimmerRGBW2').RGBW;
        expect(convertValueForState('18446744073709551615', common.type, type)).to.equal('18446744073709551615');
    });
});
